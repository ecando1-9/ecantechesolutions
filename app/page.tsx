'use client';

import { supabase } from '../lib/supabase'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface Service {
  id: number;
  title: string;
  description: string;
  preview: string;
  subtitle?: string;
  bullets?: string[];
}

interface Product {
  id: number;
  name: string;
  description: string;
  languages: string;
  version: string;
  features: string; // Changed to string since stored as text in DB
  imageUrl: string;
  githubLink?: string;
  downloadLink?: string;
  adminLink?: string;
}

interface Job {
  id: number;
  title: string;
  description: string;
  type: string;
  location: string;
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, productsRes, jobsRes] = await Promise.all([
          supabase.from('services').select('*').order('display_order', { ascending: true }).order('created_at', { ascending: false }),
          supabase.from('products').select('*').order('display_order', { ascending: true }).order('created_at', { ascending: false }),
          supabase.from('jobs').select('*').order('display_order', { ascending: true }).order('created_at', { ascending: false })
        ]);

        if (servicesRes.error) throw servicesRes.error;
        if (productsRes.error) throw productsRes.error;
        if (jobsRes.error) throw jobsRes.error;

        setServices(servicesRes.data || []);
        setProducts(productsRes.data || []);
        setJobs(jobsRes.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        setServices([]);
        setProducts([]);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Check for password reset hash/params
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      const search = window.location.search;

      if (
        (hash && hash.includes('type=recovery')) ||
        (hash && hash.includes('error_code=otp_expired')) ||
        (search && search.includes('type=recovery'))
      ) {
        // Redirect to reset-password page carrying over the hash
        window.location.href = '/reset-password' + hash;
      }
    }
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

    try {
      const { error } = await supabase
        .from('contacts')
        .insert([{ name, email, message }]);

      if (error) throw error;

      alert('Thank you for your message! We will get back to you soon.');
      form.reset();
    } catch (error: any) {
      console.error('Error sending message:', error);
      alert('Failed to send message: ' + (error.message || 'Unknown error'));
    }
  };

  const handleJobApplication = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle job application
    alert('Application submitted successfully!');
    setSelectedJob(null);
  };

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">EcanTech Esolutions</div>
          <nav>
            <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
              <li><a href="#home" className="nav-link active" onClick={() => setIsMenuOpen(false)}>Home</a></li>
              <li><a href="#about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About</a></li>
              <li><a href="#services" className="nav-link" onClick={() => setIsMenuOpen(false)}>Services</a></li>
              <li><a href="#products" className="nav-link" onClick={() => setIsMenuOpen(false)}>Products</a></li>
              <li><a href="#careers" className="nav-link" onClick={() => setIsMenuOpen(false)}>Careers</a></li>
              <li><a href="#contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
            </ul>
          </nav>
          <button
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-brand">
            <Image src="https://res.cloudinary.com/dwnpt7fdp/image/upload/v1767676082/ChatGPT_Image_Nov_17_2025_07_19_54_AM_jxpou0.png" alt="EcanTech Logo" className="hero-logo" width={80} height={80} />
            <h1 className="hero-title">EcanTech E-Solutions</h1>
            <p className="hero-tagline">Innovative Technology Solutions for Modern Businesses</p>
            <a href="#contact" className="btn btn-primary">Get Started</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About Us</h2>
          <p className="section-subtitle">
            We are a leading technology solutions provider specializing in web development, mobile applications,
            and digital transformation. Our team of experts delivers cutting-edge solutions that drive business growth.
          </p>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <a href="#services" className="btn btn-primary">Our Services</a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive technology solutions tailored to meet your business needs and drive innovation.
          </p>
          {loading ? (
            <p className="loading-placeholder">Loading services...</p>
          ) : (
            <div className="service-grid">
              {services.map((service) => (
                <div key={service.id} className="service-card">
                  <h3>{service.title}</h3>
                  <p className="service-preview">{service.preview}</p>
                  <button
                    className="btn-service-read-more"
                    onClick={() => setSelectedService(service)}
                  >
                    Read More
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products-section">
        <div className="container">
          <h2 className="section-title">Our Products</h2>
          <p className="section-subtitle">
            Explore our portfolio of innovative software solutions and applications.
          </p>
          {loading ? (
            <p className="loading-placeholder">Loading products...</p>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <Image src={product.imageUrl} alt={product.name} className="product-image" width={400} height={180} />
                  <div className="product-content">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="product-meta">
                      <span>Version: {product.version}</span>
                      <span>Tech: {product.languages}</span>
                    </div>
                    <ul className="product-features">
                      {(product.features ? product.features.split(',').map((feature, index) => feature.trim()) : []).map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                    <div className="product-links">
                      {product.githubLink && (
                        <a href={product.githubLink} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                          GitHub
                        </a>
                      )}
                      {product.downloadLink && (
                        <a href={product.downloadLink} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                          Download
                        </a>
                      )}

                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="careers-section">
        <div className="container">
          <h2 className="section-title">Join Our Team</h2>
          <p className="section-subtitle">
            We&apos;re always looking for talented individuals to join our growing team. Check out our open positions.
          </p>
          {loading ? (
            <p className="loading-placeholder">Loading job openings...</p>
          ) : (
            <div className="job-grid">
              {jobs.map((job) => (
                <div key={job.id} className="job-card">
                  <div className="job-card-content">
                    <h3>{job.title}</h3>
                    <div className="job-meta">
                      <span className="job-type">{job.type}</span>
                      <span>{job.location}</span>
                    </div>
                    <p>{job.description}</p>
                    <button
                      className="btn btn-primary"
                      onClick={() => setSelectedJob(job)}
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Ready to start your next project? We&apos;d love to hear from you.
          </p>
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>Have a question or want to work together? Reach out to us!</p>
              <ul className="social-links">
                <li>
                  <a href="mailto:ecando976@gmail.com">
                    <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                    ecando976@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:+91 8897337784">
                    <svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
                    +91 8897337784
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/in/ecantech-esolutions-436a71383/" target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
            <form className="form-container" onSubmit={handleContactSubmit}>
              <h3>Send us a message</h3>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={5} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 EcanTech E-Solutions. All rights reserved.</p>
        </div>
      </footer>

      {/* Service Modal */}
      {selectedService && (
        <div className="modal-overlay active" onClick={() => setSelectedService(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedService(null)}>&times;</button>
            <h3>{selectedService.title}</h3>
            <div className="service-modal-body">
              <p className="service-text">{selectedService.description}</p>
              {selectedService.subtitle && <h4 className="service-subtitle">{selectedService.subtitle}</h4>}
              {selectedService.bullets && (
                <ul className="service-bullets">
                  {selectedService.bullets.map((bullet, index) => (
                    <li key={index}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Job Application Modal */}
      {selectedJob && (
        <div className="modal-overlay active" onClick={() => setSelectedJob(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedJob(null)}>&times;</button>
            <h3>Apply for {selectedJob.title}</h3>
            <form className="form-container" onSubmit={handleJobApplication} style={{ margin: 0, padding: '1.5rem' }}>
              <div className="form-group">
                <label htmlFor="app-name">Full Name</label>
                <input type="text" id="app-name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="app-email">Email</label>
                <input type="email" id="app-email" name="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="app-phone">Phone</label>
                <input type="tel" id="app-phone" name="phone" />
              </div>
              <div className="form-group">
                <label htmlFor="app-resume">Resume/CV</label>
                <input type="file" id="app-resume" name="resume" accept=".pdf,.doc,.docx" />
              </div>
              <div className="form-group">
                <label htmlFor="app-cover">Cover Letter</label>
                <textarea id="app-cover" name="cover" rows={4} placeholder="Tell us why you're interested in this position..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Submit Application</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}