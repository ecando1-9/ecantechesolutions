document.addEventListener("DOMContentLoaded", function() {

    // --- Supabase Client Setup ---
    const SUPABASE_URL = 'https://udqjtjknqofraonzffgc.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVkcWp0amtucW9mcmFvbnpmZmdjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyNzgyNzUsImV4cCI6MjA3Nzg1NDI3NX0.BNQ7fcdnCusCn6iQ0_I-g0SaVuQzpO_VX_xrF5hysXo';

    // Initialize the Supabase client
    const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);


    // --- SVG Icons for Buttons -----
    const ICONS = {
        github: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg> GitHub`,
        download: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg> Download`
    };

    // Basic URL safety check to prevent javascript: URLs, etc.
    function isSafeUrl(url) {
        try {
            const u = new URL(url);
            return u.protocol === 'http:' || u.protocol === 'https:';
        } catch (_) {
            return false;
        }
    }

    // --- Helpers ---
    function buildServiceBody(description) {
        const body = document.createElement('div');
        body.className = 'service-body';

        const raw = description || '';
        const lines = String(raw).split(/\r?\n/).map(l => l.trim()).filter(Boolean);

        let bullets = null;

        lines.forEach(line => {
            if (/^🚀/.test(line) || /^Why Choose Us/i.test(line)) {
                // "Why Choose Us" style subheading
                bullets = null;
                const h4 = document.createElement('h4');
                h4.className = 'service-subtitle';
                h4.textContent = line.replace(/^🚀\s*/, '');
                body.appendChild(h4);
            } else if (/^[✅•\-]/.test(line)) {
                // Bullet point under a section
                if (!bullets) {
                    bullets = document.createElement('ul');
                    bullets.className = 'service-bullets';
                    body.appendChild(bullets);
                }
                const li = document.createElement('li');
                li.textContent = line.replace(/^[✅•\-\s]+/, '');
                bullets.appendChild(li);
            } else {
                // Normal paragraph line
                bullets = null;
                const p = document.createElement('p');
                p.className = 'service-text';
                p.textContent = line;
                body.appendChild(p);
            }
        });

        return body;
    }

    // --- Dynamic Content Rendering ---
    async function renderServices() {
        const grid = document.getElementById('service-grid');
        if (!grid) return;

        const { data: services, error } = await supabase
            .from('services')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching services:', error.message);
            grid.innerHTML = '<p class="loading-placeholder">Error loading services.</p>';
            return;
        }

        if (!services || services.length === 0) {
            grid.innerHTML = '<p class="loading-placeholder">Services will be updated soon.</p>';
            return;
        }

        grid.innerHTML = '';
        services.forEach((service, index) => {
            const card = document.createElement('div');
            card.className = 'service-card';
            card.setAttribute('data-aos', 'fade-up');
            card.setAttribute('data-aos-delay', ((index + 1) * 100));

            const titleEl = document.createElement('h3');
            titleEl.textContent = service.title || '';

            const previewEl = document.createElement('p');
            previewEl.className = 'service-preview';

            const raw = service.description || '';
            const firstLine = String(raw).split(/\r?\n/).map(l => l.trim()).filter(Boolean)[0] || '';
            let previewText = firstLine;
            if (previewText.length > 140) {
                previewText = previewText.slice(0, 137) + '...';
            }
            previewEl.textContent = previewText;

            const readMoreBtn = document.createElement('button');
            readMoreBtn.type = 'button';
            readMoreBtn.className = 'btn-service-read-more';
            readMoreBtn.textContent = 'Read more';
            readMoreBtn.addEventListener('click', () => {
                openServiceModal(service);
            });

            card.appendChild(titleEl);
            card.appendChild(previewEl);
            card.appendChild(readMoreBtn);
            grid.appendChild(card);
        });
    }

    async function renderProducts() {
        const grid = document.getElementById('product-grid');
        if (!grid) return;
        
        // Fetch data from Supabase
        const { data: products, error } = await supabase
            .from('products')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching products:', error.message);
            grid.innerHTML = '<p class="loading-placeholder">Error loading products.</p>';
            return;
        }

        if (products.length === 0) {
            grid.innerHTML = '<p class="loading-placeholder">No products are currently listed. Check back soon!</p>';
            return;
        }

        grid.innerHTML = ''; // Clear placeholder
        products.forEach((product, index) => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.setAttribute('data-aos', 'fade-up');
            card.setAttribute('data-aos-delay', (index * 100) % 300);

            const img = document.createElement('img');
            img.className = 'product-image';
            img.alt = product.name || 'Product image';
            img.src = product.imageUrl;

            const content = document.createElement('div');
            content.className = 'product-content';

            const titleEl = document.createElement('h3');
            titleEl.textContent = product.name || '';

            const descEl = document.createElement('p');
            descEl.textContent = product.description || '';

            // Extra details: version, languages, features
            const meta = document.createElement('div');
            meta.className = 'product-meta';

            if (product.version) {
                const vSpan = document.createElement('span');
                vSpan.textContent = `Version: ${product.version}`;
                meta.appendChild(vSpan);
            }

            if (product.languages) {
                const lSpan = document.createElement('span');
                lSpan.textContent = `Tech: ${product.languages}`;
                meta.appendChild(lSpan);
            }

            let featuresList = null;
            if (product.features) {
                const lines = String(product.features).split(/\r?\n/).map(l => l.trim()).filter(Boolean);
                if (lines.length > 0) {
                    featuresList = document.createElement('ul');
                    featuresList.className = 'product-features';
                    lines.forEach(line => {
                        const li = document.createElement('li');
                        li.textContent = line;
                        featuresList.appendChild(li);
                    });
                }
            }

            const linksDiv = document.createElement('div');
            linksDiv.className = 'product-links';

            if (product.githubLink && isSafeUrl(product.githubLink)) {
                const githubA = document.createElement('a');
                githubA.href = product.githubLink;
                githubA.target = '_blank';
                githubA.rel = 'noopener noreferrer';
                githubA.className = 'btn btn-secondary btn-icon';
                githubA.innerHTML = ICONS.github; // static SVG
                linksDiv.appendChild(githubA);
            }

            if (product.downloadLink && isSafeUrl(product.downloadLink)) {
                const downloadA = document.createElement('a');
                downloadA.href = product.downloadLink;
                downloadA.target = '_blank';
                downloadA.rel = 'noopener noreferrer';
                downloadA.className = 'btn btn-secondary btn-icon';
                downloadA.innerHTML = ICONS.download; // static SVG
                linksDiv.appendChild(downloadA);
            }

            content.appendChild(titleEl);
            content.appendChild(descEl);
            if (meta.childNodes.length > 0) {
                content.appendChild(meta);
            }
            if (featuresList) {
                content.appendChild(featuresList);
            }
            content.appendChild(linksDiv);

            card.appendChild(img);
            card.appendChild(content);

            grid.appendChild(card);
        });
    }

    async function renderJobs() {
        const grid = document.getElementById('job-grid');
        if (!grid) return;

        // Fetch data from Supabase
        const { data: jobs, error } = await supabase
            .from('jobs')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (error) {
            console.error('Error fetching jobs:', error.message);
            grid.innerHTML = '<p class="loading-placeholder">Error loading positions.</p>';
            return;
        }

        if (jobs.length === 0) {
            grid.innerHTML = '<p class="loading-placeholder">There are no open positions at this time. Please check back later.</p>';
            return;
        }
        
        grid.innerHTML = ''; // Clear placeholder
        jobs.forEach((job, index) => {
            const card = document.createElement('div');
            card.className = 'job-card';
            card.setAttribute('data-aos', 'fade-up');
            card.setAttribute('data-aos-delay', (index * 100) % 300);

            const content = document.createElement('div');
            content.className = 'job-card-content';

            const titleEl = document.createElement('h3');
            titleEl.textContent = job.title || '';

            const meta = document.createElement('div');
            meta.className = 'job-meta';

            const typeSpan = document.createElement('span');
            typeSpan.className = 'job-type';
            typeSpan.textContent = job.type || '';

            const locSpan = document.createElement('span');
            locSpan.className = 'job-location';
            locSpan.textContent = job.location || '';

            meta.appendChild(typeSpan);
            meta.appendChild(locSpan);

            const descEl = document.createElement('p');
            descEl.textContent = job.description || '';

            const applyBtn = document.createElement('button');
            applyBtn.className = 'btn btn-primary apply-btn';
            applyBtn.dataset.jobTitle = job.title || '';
            applyBtn.textContent = 'Apply Now';

            content.appendChild(titleEl);
            content.appendChild(meta);
            content.appendChild(descEl);

            card.appendChild(content);
            card.appendChild(applyBtn);

            grid.appendChild(card);
        });
        
        // Re-attach modal listeners after rendering
        attachModalListeners();
    }

    // --- Service Details Modal ---
    const serviceModalOverlay = document.getElementById('service-modal-overlay');
    const serviceModalCloseBtn = document.getElementById('service-modal-close-btn');
    const serviceModalTitle = document.getElementById('service-modal-title');
    const serviceModalBody = document.getElementById('service-modal-body');

    function openServiceModal(service) {
        if (!serviceModalOverlay) return;
        serviceModalTitle.textContent = service.title || '';
        serviceModalBody.innerHTML = '';
        serviceModalBody.appendChild(buildServiceBody(service.description || ''));
        serviceModalOverlay.classList.add('active');
    }

    function closeServiceModal() {
        if (!serviceModalOverlay) return;
        serviceModalOverlay.classList.remove('active');
    }

    if (serviceModalCloseBtn) {
        serviceModalCloseBtn.addEventListener('click', closeServiceModal);
    }
    if (serviceModalOverlay) {
        serviceModalOverlay.addEventListener('click', (e) => {
            if (e.target === serviceModalOverlay) {
                closeServiceModal();
            }
        });
    }

    // --- Job Application Modal ---
    const modalOverlay = document.getElementById('job-modal-overlay');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const applicationForm = document.getElementById('application-form');
    const modalJobTitle = document.getElementById('modal-job-title');

    function openModal(jobTitle) {
        if (modalOverlay) {
            modalJobTitle.textContent = jobTitle;
            modalOverlay.classList.add('active');
        }
    }

    function closeModal() {
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            applicationForm.reset();
        }
    }

    function attachModalListeners() {
        document.querySelectorAll('.apply-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                openModal(btn.dataset.jobTitle);
            });
        });
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }
    
    if (applicationForm) {
        applicationForm.addEventListener("submit", function(e) {
            e.preventDefault();
            alert("Thank you! Your application has been submitted.");
            closeModal();
        });
    }

    // --- Mobile Navigation Toggle ---
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navLinkItems = document.querySelectorAll(".nav-link");

    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            menuToggle.classList.toggle("active");
        });
    }

    navLinkItems.forEach(link => {
        link.addEventListener("click", () => {
            if (navLinks.classList.contains("active")) {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
            }
        });
    });

    // --- Contact Form (No Backend) ---
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            alert("Thank you for your message! We will get back to you soon.");
            contactForm.reset();
        });
    }

    // --- Initialize App ---
    renderServices();
    renderProducts();
    renderJobs();
    AOS.init({
        duration: 600,
        once: true
        // ** THE FIX: I have removed 'disable: mobile' **
    });
});