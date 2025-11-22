document.addEventListener("DOMContentLoaded", function() {

    // --- Supabase Client Setup ---
    const SUPABASE_URL = 'https://udqjtjknqofraonzffgc.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVkcWp0amtucW9mcmFvbnpmZmdjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyNzgyNzUsImV4cCI6MjA3Nzg1NDI3NX0.BNQ7fcdnCusCn6iQ0_I-g0SaVuQzpO_VX_xrF5hysXo';

    const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    // --- DOM Elements ---
    const loginContainer = document.getElementById('login-container');
    const adminPanel = document.getElementById('admin-panel');
    const loginForm = document.getElementById('login-form');
    const loginError = document.getElementById('login-error');
    const logoutBtn = document.getElementById('logout-btn');
    const userEmailDisplay = document.getElementById('user-email');

    // NEW: Dashboard Elements
    const navProducts = document.getElementById('nav-products');
    const navServices = document.getElementById('nav-services');
    const navJobs = document.getElementById('nav-jobs');
    const productsSection = document.getElementById('products-section');
    const servicesSection = document.getElementById('services-section');
    const jobsSection = document.getElementById('jobs-section');

    // Product Form
    const productForm = document.getElementById('product-form');
    const productSubmitBtn = document.getElementById('product-submit-btn');
    const productCancelBtn = document.getElementById('product-cancel-btn');
    const productList = document.getElementById('product-list');

    // Service Form
    const serviceForm = document.getElementById('service-form');
    const serviceSubmitBtn = document.getElementById('service-submit-btn');
    const serviceCancelBtn = document.getElementById('service-cancel-btn');
    const serviceList = document.getElementById('service-list');

    // Job Form
    const jobForm = document.getElementById('job-form');
    const jobSubmitBtn = document.getElementById('job-submit-btn');
    const jobCancelBtn = document.getElementById('job-cancel-btn');
    const jobList = document.getElementById('job-list');

    // --- NEW: Dashboard Navigation Logic ---
    function showSection(sectionId) {
        // Hide all sections
        productsSection.classList.remove('active');
        servicesSection.classList.remove('active');
        jobsSection.classList.remove('active');
        
        // Remove active class from all nav links
        navProducts.classList.remove('active');
        navServices.classList.remove('active');
        navJobs.classList.remove('active');

        // Show the target section
        if (sectionId === 'products') {
            productsSection.classList.add('active');
            navProducts.classList.add('active');
        } else if (sectionId === 'services') {
            servicesSection.classList.add('active');
            navServices.classList.add('active');
        } else if (sectionId === 'jobs') {
            jobsSection.classList.add('active');
            navJobs.classList.add('active');
        }
    }

    navProducts.addEventListener('click', (e) => {
        e.preventDefault();
        showSection('products');
        window.location.hash = 'products'; // Update URL hash
    });

    navServices.addEventListener('click', (e) => {
        e.preventDefault();
        showSection('services');
        window.location.hash = 'services'; // Update URL hash
    });

    navJobs.addEventListener('click', (e) => {
        e.preventDefault();
        showSection('jobs');
        window.location.hash = 'jobs'; // Update URL hash
    });


    // --- Authentication ---
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        loginError.textContent = ''; 

        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        });

        if (error) {
            console.error('Login error:', error.message);
            loginError.textContent = 'Login failed. Please check your email and password.';
        }
        // onAuthStateChange will handle showing the panel
    });

    logoutBtn.addEventListener('click', async () => {
        await supabase.auth.signOut();
    });

    supabase.auth.onAuthStateChange((event, session) => {
        if (session && session.user) {
            // User is logged in
            loginContainer.style.display = 'none';
            adminPanel.style.display = 'flex'; // Use flex for sidebar layout
            userEmailDisplay.textContent = session.user.email;
            
            // Load data
            renderProducts();
            renderServices();
            renderJobs();

            // Check URL hash to show correct section
            const hash = window.location.hash.replace('#', '');
            if (hash === 'jobs') {
                showSection('jobs');
            } else if (hash === 'services') {
                showSection('services');
            } else {
                showSection('products'); // Default to products
            }

        } else {
            // User is logged out
            loginContainer.style.display = 'flex';
            adminPanel.style.display = 'none';
            userEmailDisplay.textContent = '';
        }
    });

    // --- Render Functions (Async) ---
    async function renderProducts() {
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
            
            const viewLink = product.downloadLink || product.githubLink;
            const viewButton = viewLink ? `<button class="btn btn-view" data-link="${viewLink}">View</button>` : '';

            // NEW: Add the admin panel button
            const adminButton = product.adminLink ? `<button class="btn btn-admin-panel" data-link="${product.adminLink}">Panel</button>` : '';

            item.innerHTML = `
                <div class="admin-item-content">
                    <h4>${product.name}</h4>
                    <p>${product.description ? product.description.substring(0, 60) + (product.description.length > 60 ? '...' : '') : ''}</p>
                    <p class="admin-meta">
                        ${product.version ? `Version: ${product.version}` : ''}
                        ${product.languages ? ` | Tech: ${product.languages}` : ''}
                    </p>
                </div>
                <div class="admin-item-actions">
                    ${adminButton}
                    ${viewButton} 
                    <button class="btn btn-edit" data-id="${product.id}">Edit</button>
                    <button class="btn btn-danger" data-id="${product.id}">Delete</button>
                </div>
            `;
            productList.appendChild(item);
        });
    }

    async function renderServices() {
        const { data: services, error } = await supabase
            .from('services')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching services:', error.message);
            return;
        }

        serviceList.innerHTML = '';
        if (!services || services.length === 0) {
            serviceList.innerHTML = '<p>No services added yet.</p>';
            return;
        }

        services.forEach(service => {
            const item = document.createElement('div');
            item.className = 'admin-item';
            item.innerHTML = `
                <div class="admin-item-content">
                    <h4>${service.title}</h4>
                    <p>${(service.description || '').substring(0, 80)}...</p>
                </div>
                <div class="admin-item-actions">
                    <button class="btn btn-edit" data-id="${service.id}">Edit</button>
                    <button class="btn btn-danger" data-id="${service.id}">Delete</button>
                </div>
            `;
            serviceList.appendChild(item);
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
    productForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('product-id').value;
        const productData = {
            name: document.getElementById('product-name').value,
            description: document.getElementById('product-desc').value,
            languages: document.getElementById('product-langs').value || null,
            version: document.getElementById('product-version').value || null,
            features: document.getElementById('product-features').value || null,
            imageUrl: document.getElementById('product-image').value,
            githubLink: document.getElementById('product-github').value || null,
            downloadLink: document.getElementById('product-download').value || null,
            adminLink: document.getElementById('product-admin-link').value || null // NEW: Save admin link
        };

        let error;
        if (id) {
            const { error: updateError } = await supabase
                .from('products')
                .update(productData)
                .eq('id', id);
            error = updateError;
        } else {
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
        // This is for the "View" and "Panel" buttons
        if (e.target.classList.contains('btn-view') || e.target.classList.contains('btn-admin-panel')) {
            window.open(e.target.dataset.link, '_blank');
            return;
        }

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
            document.getElementById('product-name').value = product.name || '';
            document.getElementById('product-desc').value = product.description || '';
            document.getElementById('product-langs').value = product.languages || '';
            document.getElementById('product-version').value = product.version || '';
            document.getElementById('product-features').value = product.features || '';
            document.getElementById('product-image').value = product.imageUrl || '';
            document.getElementById('product-github').value = product.githubLink || '';
            document.getElementById('product-download').value = product.downloadLink || '';
            document.getElementById('product-admin-link').value = product.adminLink || ''; // NEW: Load admin link
            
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

    // --- Service CRUD (Async) ---
    serviceForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('service-id').value;
        const serviceData = {
            title: document.getElementById('service-title').value,
            description: document.getElementById('service-desc').value,
        };

        let error;
        if (id) {
            const { error: updateError } = await supabase
                .from('services')
                .update(serviceData)
                .eq('id', id);
            error = updateError;
        } else {
            const { error: insertError } = await supabase
                .from('services')
                .insert([serviceData]);
            error = insertError;
        }

        if (error) {
            alert('Error saving service: ' + error.message);
        } else {
            resetServiceForm();
            renderServices();
        }
    });

    serviceList.addEventListener('click', async (e) => {
        const id = e.target.dataset.id;
        if (!id) return;

        if (e.target.classList.contains('btn-danger')) {
            if (confirm('Are you sure you want to delete this service?')) {
                const { error } = await supabase
                    .from('services')
                    .delete()
                    .eq('id', id);
                if (error) alert('Error deleting service: ' + error.message);
                else renderServices();
            }
        } else if (e.target.classList.contains('btn-edit')) {
            const { data: services, error } = await supabase
                .from('services')
                .select('*')
                .eq('id', id);
            
            if (error || !services || services.length === 0) {
                alert('Error fetching service details: ' + (error?.message || 'Not found'));
                return;
            }

            const service = services[0];
            document.getElementById('service-id').value = service.id;
            document.getElementById('service-title').value = service.title || '';
            document.getElementById('service-desc').value = service.description || '';

            serviceSubmitBtn.textContent = 'Update Service';
            serviceCancelBtn.style.display = 'inline-block';
            serviceForm.scrollIntoView({ behavior: 'smooth' });
        }
    });

    function resetServiceForm() {
        serviceForm.reset();
        document.getElementById('service-id').value = '';
        serviceSubmitBtn.textContent = 'Add Service';
        serviceCancelBtn.style.display = 'none';
    }
    serviceCancelBtn.addEventListener('click', resetServiceForm);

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