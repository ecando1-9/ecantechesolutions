document.addEventListener("DOMContentLoaded", function() {

    // --- Supabase Client Setup ---
    const SUPABASE_URL = 'https://udqjtjknqofraonzffgc.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVkcWp0amtucW9mcmFvbnpmZmdjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyNzgyNzUsImV4cCI6MjA3Nzg1NDI3NX0.BNQ7fcdnCusCn6iQ0_I-g0SaVuQzpO_VX_xrF5hysXo';

    // Initialize the Supabase client
    const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    // --- DOM Elements ---
    const loginContainer = document.getElementById('login-container');
    const adminPanel = document.getElementById('admin-panel');
    const loginForm = document.getElementById('login-form');
    const loginError = document.getElementById('login-error');
    const logoutBtn = document.getElementById('logout-btn');
    const userEmailDisplay = document.getElementById('user-email');

    // Product Form
    const productForm = document.getElementById('product-form');
    const productSubmitBtn = document.getElementById('product-submit-btn');
    const productCancelBtn = document.getElementById('product-cancel-btn');
    const productList = document.getElementById('product-list');

    // Job Form
    const jobForm = document.getElementById('job-form');
    const jobSubmitBtn = document.getElementById('job-submit-btn');
    const jobCancelBtn = document.getElementById('job-cancel-btn');
    const jobList = document.getElementById('job-list');

    // --- Authentication ---

    // Handle Login
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        loginError.textContent = ''; // Clear previous errors

        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        });

        if (error) {
            console.error('Login error:', error.message);
            loginError.textContent = 'Login failed. Please check your email and password.';
        }
        // The onAuthStateChange listener will handle showing the admin panel
    });

    // Handle Logout
    logoutBtn.addEventListener('click', async () => {
        const { error } = await supabase.auth.signOut();
        if (error) {
            console.error('Logout error:', error.message);
        }
        // The onAuthStateChange listener will handle hiding the admin panel
    });

    // Check auth state on load and when it changes
    supabase.auth.onAuthStateChange((event, session) => {
        if (session && session.user) {
            // User is logged in
            loginContainer.style.display = 'none';
            adminPanel.style.display = 'block';
            userEmailDisplay.textContent = `Logged in as: ${session.user.email}`;
            // Load data now that we are authenticated
            renderProducts();
            renderJobs();
        } else {
            // User is logged out
            loginContainer.style.display = 'flex';
            adminPanel.style.display = 'none';
            userEmailDisplay.textContent = '';
        }
    });

    // --- Render Functions (Async) ---
    async function renderProducts() {
        // We can select data because our RLS policy allows public reads
        const { data: products, error } = await supabase
            .from('products')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching products:', error.message);
            return;
        }

        productList.innerHTML = '';
        if (products.length === 0) {
            productList.innerHTML = '<p>No products added yet.</p>';
            return;
        }
        products.forEach(product => {
            const item = document.createElement('div');
            item.className = 'admin-item';
            item.innerHTML = `
                <div class="admin-item-content">
                    <h4>${product.name}</h4>
                    <p>${product.description.substring(0, 50)}...</p>
                </div>
                <div class="admin-item-actions">
                    <button class="btn btn-edit" data-id="${product.id}">Edit</button>
                    <button class="btn btn-danger" data-id="${product.id}">Delete</button>
                </div>
            `;
            productList.appendChild(item);
        });
    }

    async function renderJobs() {
        const { data: jobs, error } = await supabase
            .from('jobs')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching jobs:', error.message);
            return;
        }

        jobList.innerHTML = '';
        if (jobs.length === 0) {
            jobList.innerHTML = '<p>No jobs added yet.</p>';
            return;
        }
        jobs.forEach(job => {
            const item = document.createElement('div');
            item.className = 'admin-item';
            item.innerHTML = `
                <div class="admin-item-content">
                    <h4>${job.title}</h4>
                    <p>${job.type} - ${job.location}</p>
                </div>
                <div class="admin-item-actions">
                    <button class="btn btn-edit" data-id="${job.id}">Edit</button>
                    <button class="btn btn-danger" data-id="${job.id}">Delete</button>
                </div>
            `;
            jobList.appendChild(item);
        });
    }

    // --- Product CRUD (Async) ---
    // These functions will now only work if the user is logged in,
    // thanks to our RLS policies.
    productForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('product-id').value;
        const productData = {
            name: document.getElementById('product-name').value,
            description: document.getElementById('product-desc').value,
            imageUrl: document.getElementById('product-image').value,
            githubLink: document.getElementById('product-github').value || null,
            downloadLink: document.getElementById('product-download').value || null
        };

        let error;
        if (id) {
            // Update existing
            const { error: updateError } = await supabase
                .from('products')
                .update(productData)
                .eq('id', id);
            error = updateError;
        } else {
            // Add new
            const { error: insertError } = await supabase
                .from('products')
                .insert([productData]);
            error = insertError;
        }

        if (error) {
            alert('Error saving product: ' + error.message);
        } else {
            resetProductForm();
            renderProducts();
        }
    });

    productList.addEventListener('click', async (e) => {
        const id = e.target.dataset.id;
        if (!id) return;

        if (e.target.classList.contains('btn-danger')) {
            if (confirm('Are you sure you want to delete this product?')) {
                const { error } = await supabase
                    .from('products')
                    .delete()
                    .eq('id', id);
                if (error) alert('Error deleting product: ' + error.message);
                else renderProducts();
            }
        } else if (e.target.classList.contains('btn-edit')) {
            const { data: products, error } = await supabase
                .from('products')
                .select('*')
                .eq('id', id);
            
            if (error || !products || products.length === 0) {
                alert('Error fetching product details: ' + (error?.message || 'Not found'));
                return;
            }

            const product = products[0];
            document.getElementById('product-id').value = product.id;
            document.getElementById('product-name').value = product.name;
            document.getElementById('product-desc').value = product.description;
            document.getElementById('product-image').value = product.imageUrl;
            document.getElementById('product-github').value = product.githubLink || '';
            document.getElementById('product-download').value = product.downloadLink || '';
            
            productSubmitBtn.textContent = 'Update Product';
            productCancelBtn.style.display = 'inline-block';
            productForm.scrollIntoView({ behavior: 'smooth' });
        }
    });

    function resetProductForm() {
        productForm.reset();
        document.getElementById('product-id').value = '';
        productSubmitBtn.textContent = 'Add Product';
        productCancelBtn.style.display = 'none';
    }
    productCancelBtn.addEventListener('click', resetProductForm);

    // --- Job CRUD (Async) ---
    jobForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('job-id').value;
        const jobData = {
            title: document.getElementById('job-title').value,
            type: document.getElementById('job-type').value,
            location: document.getElementById('job-location').value,
            description: document.getElementById('job-desc').value,
        };

        let error;
        if (id) {
            const { error: updateError } = await supabase
                .from('jobs')
                .update(jobData)
                .eq('id', id);
            error = updateError;
        } else {
            const { error: insertError } = await supabase
                .from('jobs')
                .insert([jobData]);
            error = insertError;
        }

        if (error) {
            alert('Error saving job: ' + error.message);
        } else {
            resetJobForm();
            renderJobs();
        }
    });

    jobList.addEventListener('click', async (e) => {
        const id = e.target.dataset.id;
        if (!id) return;

        if (e.target.classList.contains('btn-danger')) {
            if (confirm('Are you sure you want to delete this job?')) {
                const { error } = await supabase
                    .from('jobs')
                    .delete()
                    .eq('id',id);
                if (error) alert('Error deleting job: ' + error.message);
                else renderJobs();
            }
        } else if (e.target.classList.contains('btn-edit')) {
            const { data: jobs, error } = await supabase
                .from('jobs')
                .select('*')
                .eq('id', id);
            
            if (error || !jobs || jobs.length === 0) {
                alert('Error fetching job details: ' + (error?.message || 'Not found'));
                return;
            }
            
            const job = jobs[0];
            document.getElementById('job-id').value = job.id;
            document.getElementById('job-title').value = job.title;
            document.getElementById('job-type').value = job.type;
            document.getElementById('job-location').value = job.location;
            document.getElementById('job-desc').value = job.description;

            jobSubmitBtn.textContent = 'Update Job';
            jobCancelBtn.style.display = 'inline-block';
            jobForm.scrollIntoView({ behavior: 'smooth' });
        }
    });

    function resetJobForm() {
        jobForm.reset();
        document.getElementById('job-id').value = '';
        jobSubmitBtn.textContent = 'Add Job';
        jobCancelBtn.style.display = 'none';
    }
    jobCancelBtn.addEventListener('click', resetJobForm);
});