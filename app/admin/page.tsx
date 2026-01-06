'use client'

import { useState, useEffect } from 'react'
import { createClient, Session } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://udqjtjknqofraonzffgc.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVkcWp0amtucW9mcmFvbnpmZmdjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyNzgyNzUsImV4cCI6MjA3Nzg1NDI3NX0.BNQ7fcdnCusCn6iQ0_I-g0SaVuQzpO_VX_xrF5hysXo';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [resetMessage, setResetMessage] = useState('')
  const [activeSection, setActiveSection] = useState<string>('products')
  const [products, setProducts] = useState<any[]>([])
  const [services, setServices] = useState<any[]>([])
  const [jobs, setJobs] = useState<any[]>([])
  const [contacts, setContacts] = useState<any[]>([])

  // Product form state
  const [productForm, setProductForm] = useState({
    id: '',
    name: '',
    description: '',
    languages: '',
    version: '',
    features: '',
    imageUrl: '',
    githubLink: '',
    downloadLink: '',
    adminLink: '',
    display_order: 0
  })

  // Service form state
  const [serviceForm, setServiceForm] = useState({
    id: '',
    title: '',
    description: '',
    display_order: 0
  })

  // Job form state
  const [jobForm, setJobForm] = useState({
    id: '',
    title: '',
    type: '',
    location: '',
    description: '',
    display_order: 0
  })

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      if (session) {
        loadData()
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      if (session) {
        loadData()
      }
    })

    return () => subscription.unsubscribe()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const loadData = async () => {
    await Promise.all([renderProducts(), renderServices(), renderJobs(), renderContacts()])
  }

  const renderProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false })

    if (error) {
      console.error("Error fetching products", error);
    } else {
      setProducts(data || []);
    }
  }

  const renderServices = async () => {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false })

    if (error) {
      console.error("Error fetching services", error);
    } else {
      setServices(data || []);
    }
  }

  const renderJobs = async () => {
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false })

    if (error) {
      console.error("Error fetching jobs", error);
    } else {
      setJobs(data || []);
    }
  }

  const renderContacts = async () => {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error("Error fetching contacts", error);
    } else {
      setContacts(data || []);
    }
  }

  const deleteContact = async (id: number) => {
    if (confirm('Are you sure you want to delete this message?')) {
      const { error } = await supabase
        .from('contacts')
        .delete()
        .eq('id', id)
      if (error) alert('Error deleting message: ' + error.message)
      else renderContacts()
    }
  }

  // --- Helper to swap display_order ---
  // --- Helper to swap display_order ---
  const moveItem = async (table: string, currentItem: any, direction: 'up' | 'down', list: any[], refresh: () => void) => {
    const currentIndex = list.findIndex(i => i.id === currentItem.id);
    if (currentIndex === -1) return;

    const currentOrder = currentItem.display_order || 0;

    // Find the item to swap with
    let targetItem;
    if (direction === 'up') {
      if (currentIndex === 0) return; // Already at top
      targetItem = list[currentIndex - 1];
    } else {
      if (currentIndex === list.length - 1) return; // Already at bottom
      targetItem = list[currentIndex + 1];
    }

    // Prepare updates

    const item1 = list[currentIndex];
    const item2 = targetItem;

    let order1 = item1.display_order;
    let order2 = item2.display_order;

    // If orders are identical, force a difference so swap works visually
    if (order1 === order2) {
      if (direction === 'up') {
        order1 = order2 + 1; // item1 was "below" item2 logically but had same number
      } else {
        order2 = order1 + 1;
      }
    }

    // Swap
    const updates = [
      { id: item1.id, display_order: order2 },
      { id: item2.id, display_order: order1 }
    ];

    for (const update of updates) {
      await supabase.from(table).update({ display_order: update.display_order }).eq('id', update.id);
    }

    refresh();
  }

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoginError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setLoginError('Login failed. Please check your email and password.')
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setResetMessage('')
    setLoginError('')

    const { error } = await supabase.auth.resetPasswordForEmail(resetEmail, {
      redirectTo: typeof window !== 'undefined' ? `${window.location.origin}/reset-password` : undefined,
    })

    if (error) {
      setLoginError(error.message)
    } else {
      setResetMessage('Password reset link sent! Check your email.')
    }
  }

  const showSection = (section: string) => {
    setActiveSection(section)
  }

  // Product CRUD
  const handleProductSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const { id, ...data } = productForm
    let error
    if (productForm.id) {
      const { error: updateError } = await supabase
        .from('products')
        .update(data)
        .eq('id', productForm.id)
      error = updateError
    } else {
      const { error: insertError } = await supabase
        .from('products')
        .insert([data])
      error = insertError
    }
    if (error) {
      alert('Error saving product: ' + error.message)
    } else {
      resetProductForm()
      renderProducts()
    }
  }

  const resetProductForm = () => {
    setProductForm({
      id: '',
      name: '',
      description: '',
      languages: '',
      version: '',
      features: '',
      imageUrl: '',
      githubLink: '',
      downloadLink: '',
      adminLink: '',
      display_order: 0
    })
  }

  const editProduct = async (id: number) => {
    const product = products.find(p => p.id === id)
    if (product) {
      setProductForm(product)
    }
  }

  const deleteProduct = async (id: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id)
      if (error) alert('Error deleting product: ' + error.message)
      else renderProducts()
    }
  }

  // Service CRUD
  const handleServiceSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const { id, ...data } = serviceForm
    let error
    if (serviceForm.id) {
      const { error: updateError } = await supabase
        .from('services')
        .update(data)
        .eq('id', serviceForm.id)
      error = updateError
    } else {
      const { error: insertError } = await supabase
        .from('services')
        .insert([data])
      error = insertError
    }
    if (error) {
      alert('Error saving service: ' + error.message)
    } else {
      resetServiceForm()
      renderServices()
    }
  }

  const resetServiceForm = () => {
    setServiceForm({
      id: '',
      title: '',
      description: '',
      display_order: 0
    })
  }

  const editService = async (id: number) => {
    const service = services.find(s => s.id === id)
    if (service) {
      setServiceForm(service)
    }
  }

  const deleteService = async (id: number) => {
    if (confirm('Are you sure you want to delete this service?')) {
      const { error } = await supabase
        .from('services')
        .delete()
        .eq('id', id)
      if (error) alert('Error deleting service: ' + error.message)
      else renderServices()
    }
  }

  // Job CRUD
  const handleJobSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = { ...jobForm }
    delete (data as any).id
    let error
    if (jobForm.id) {
      const { error: updateError } = await supabase
        .from('jobs')
        .update(data)
        .eq('id', jobForm.id)
      error = updateError
    } else {
      const { error: insertError } = await supabase
        .from('jobs')
        .insert([data])
      error = insertError
    }
    if (error) {
      alert('Error saving job: ' + error.message)
    } else {
      resetJobForm()
      renderJobs()
    }
  }

  const resetJobForm = () => {
    setJobForm({
      id: '',
      title: '',
      type: '',
      location: '',
      description: '',
      display_order: 0
    })
  }

  const editJob = async (id: number) => {
    const job = jobs.find(j => j.id === id)
    if (job) {
      setJobForm(job)
    }
  }

  const deleteJob = async (id: number) => {
    if (confirm('Are you sure you want to delete this job?')) {
      const { error } = await supabase
        .from('jobs')
        .delete()
        .eq('id', id)
      if (error) alert('Error deleting job: ' + error.message)
      else renderJobs()
    }
  }

  if (!session) {
    return (
      <div className="login-container">
        {showForgotPassword ? (
          <form className="admin-form" onSubmit={handleForgotPassword}>
            <h2>Reset Password</h2>
            <div className="form-group">
              <label htmlFor="reset-email">Enter your email</label>
              <input
                type="email"
                id="reset-email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                required
              />
            </div>
            {resetMessage && <div className="text-center text-green-500 mb-4">{resetMessage}</div>}
            {loginError && <div className="error-message">{loginError}</div>}
            <button type="submit" className="btn btn-primary">Send Reset Link</button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ marginTop: '1rem', width: '100%' }}
              onClick={() => { setShowForgotPassword(false); setResetMessage(''); setLoginError(''); }}
            >
              Back to Login
            </button>
          </form>
        ) : (
          <form className="admin-form" onSubmit={handleLogin}>
            <h2>Admin Login</h2>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="error-message">{loginError}</div>
            <button type="submit" className="btn btn-primary">Login</button>
            <button
              type="button"
              className="text-center w-full mt-4 text-sm text-gray-400 hover:text-white bg-transparent border-none cursor-pointer"
              onClick={() => setShowForgotPassword(true)}
            >
              Forgot Password?
            </button>
          </form>
        )}
      </div>
    )
  }

  return (
    <div className="admin-panel">
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>EcanTech E-Solutions Admin</h3>
        </div>
        <nav className="sidebar-nav">
          <a
            href="#products"
            className={`nav-link ${activeSection === 'products' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); showSection('products') }}
          >
            Products
          </a>
          <a
            href="#services"
            className={`nav-link ${activeSection === 'services' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); showSection('services') }}
          >
            Services
          </a>
          <a
            href="#jobs"
            className={`nav-link ${activeSection === 'jobs' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); showSection('jobs') }}
          >
            Jobs
          </a>
          <a
            href="#contacts"
            className={`nav-link ${activeSection === 'contacts' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); showSection('contacts') }}
          >
            Messages
          </a>
        </nav>
        <div className="sidebar-footer">
          <div className="user-email">{session.user.email}</div>
          <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
        </div>
      </div>
      <div className="main-content">
        {/* Products Section */}
        <div className={`admin-section ${activeSection === 'products' ? 'active' : ''}`}>
          <h2>Manage Products</h2>
          <form className="admin-form" onSubmit={handleProductSubmit}>
            <input type="hidden" value={productForm.id} />
            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="product-order">Display Order (1 = First)</label>
                <input
                  type="number"
                  id="product-order"
                  value={productForm.display_order}
                  onChange={(e) => setProductForm({ ...productForm, display_order: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="product-name">Name</label>
              <input
                type="text"
                id="product-name"
                value={productForm.name}
                onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="product-desc">Description</label>
              <textarea
                id="product-desc"
                value={productForm.description}
                onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
              />
            </div>
            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="product-langs">Languages/Tech</label>
                <input
                  type="text"
                  id="product-langs"
                  value={productForm.languages}
                  onChange={(e) => setProductForm({ ...productForm, languages: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="product-version">Version</label>
                <input
                  type="text"
                  id="product-version"
                  value={productForm.version}
                  onChange={(e) => setProductForm({ ...productForm, version: e.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="product-features">Features</label>
              <textarea
                id="product-features"
                value={productForm.features}
                onChange={(e) => setProductForm({ ...productForm, features: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="product-image">Image URL</label>
              <input
                type="url"
                id="product-image"
                value={productForm.imageUrl}
                onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
              />
            </div>
            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="product-github">GitHub Link</label>
                <input
                  type="url"
                  id="product-github"
                  value={productForm.githubLink}
                  onChange={(e) => setProductForm({ ...productForm, githubLink: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="product-download">Download Link</label>
                <input
                  type="url"
                  id="product-download"
                  value={productForm.downloadLink}
                  onChange={(e) => setProductForm({ ...productForm, downloadLink: e.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="product-admin-link">Admin Panel Link</label>
              <input
                type="url"
                id="product-admin-link"
                value={productForm.adminLink}
                onChange={(e) => setProductForm({ ...productForm, adminLink: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              {productForm.id ? 'Update Product' : 'Add Product'}
            </button>
            {productForm.id && (
              <button type="button" className="btn btn-secondary" onClick={resetProductForm}>
                Cancel
              </button>
            )}
          </form>
          <div className="item-list">
            {products.map(product => (
              <div key={product.id} className="admin-item">
                <div className="admin-item-content">
                  <h4>{product.name}</h4>
                  <p>{product.description ? product.description.substring(0, 60) + (product.description.length > 60 ? '...' : '') : ''}</p>
                  <p className="admin-meta">
                    {product.version ? `Version: ${product.version}` : ''}
                    {product.languages ? ` | Tech: ${product.languages}` : ''}
                    {` | Order: ${product.display_order || 0}`}
                  </p>
                </div>
                <div className="admin-item-actions">
                  {product.adminLink && (
                    <button className="btn btn-admin-panel" onClick={() => window.open(product.adminLink, '_blank')}>
                      Panel
                    </button>
                  )}
                  {(product.downloadLink || product.githubLink) && (
                    <button className="btn btn-view" onClick={() => window.open(product.downloadLink || product.githubLink, '_blank')}>
                      View
                    </button>
                  )}
                  <button className="btn-sm-icon" onClick={() => moveItem('products', product, 'up', products, renderProducts)}>▲</button>
                  <button className="btn-sm-icon" onClick={() => moveItem('products', product, 'down', products, renderProducts)}>▼</button>
                  <button className="btn btn-edit" onClick={() => editProduct(product.id)}>
                    Edit
                  </button>
                  <button className="btn btn-danger" onClick={() => deleteProduct(product.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className={`admin-section ${activeSection === 'services' ? 'active' : ''}`}>
          <h2>Manage Services</h2>
          <form className="admin-form" onSubmit={handleServiceSubmit}>
            <input type="hidden" value={serviceForm.id} />
            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="service-order">Display Order (1 = First)</label>
                <input
                  type="number"
                  id="service-order"
                  value={serviceForm.display_order}
                  onChange={(e) => setServiceForm({ ...serviceForm, display_order: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="service-title">Title</label>
              <input
                type="text"
                id="service-title"
                value={serviceForm.title}
                onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="service-desc">Description</label>
              <textarea
                id="service-desc"
                value={serviceForm.description}
                onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              {serviceForm.id ? 'Update Service' : 'Add Service'}
            </button>
            {serviceForm.id && (
              <button type="button" className="btn btn-secondary" onClick={resetServiceForm}>
                Cancel
              </button>
            )}
          </form>
          <div className="item-list">
            {services.map(service => (
              <div key={service.id} className="admin-item">
                <div className="admin-item-content">
                  <h4>{service.title} <small style={{ fontSize: '0.8em', color: 'var(--medium-text)' }}>(Order: {service.display_order || 0})</small></h4>
                  <p>{service.description ? service.description.substring(0, 80) + '...' : ''}</p>
                </div>
                <div className="admin-item-actions">
                  <button className="btn-sm-icon" onClick={() => moveItem('services', service, 'up', services, renderServices)}>▲</button>
                  <button className="btn-sm-icon" onClick={() => moveItem('services', service, 'down', services, renderServices)}>▼</button>
                  <button className="btn btn-edit" onClick={() => editService(service.id)}>
                    Edit
                  </button>
                  <button className="btn btn-danger" onClick={() => deleteService(service.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Jobs Section */}
        <div className={`admin-section ${activeSection === 'jobs' ? 'active' : ''}`}>
          <h2>Manage Jobs</h2>
          <form className="admin-form" onSubmit={handleJobSubmit}>
            <input type="hidden" value={jobForm.id} />
            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="job-order">Display Order (1 = First)</label>
                <input
                  type="number"
                  id="job-order"
                  value={jobForm.display_order}
                  onChange={(e) => setJobForm({ ...jobForm, display_order: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="job-title">Title</label>
              <input
                type="text"
                id="job-title"
                value={jobForm.title}
                onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                required
              />
            </div>
            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="job-type">Type</label>
                <select
                  id="job-type"
                  value={jobForm.type}
                  onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })}
                  required
                >
                  <option value="">Select Type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Freelance">Freelance</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="job-location">Location</label>
                <input
                  type="text"
                  id="job-location"
                  value={jobForm.location}
                  onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="job-desc">Description</label>
              <textarea
                id="job-desc"
                value={jobForm.description}
                onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              {jobForm.id ? 'Update Job' : 'Add Job'}
            </button>
            {jobForm.id && (
              <button type="button" className="btn btn-secondary" onClick={resetJobForm}>
                Cancel
              </button>
            )}
          </form>
          <div className="item-list">
            {jobs.map(job => (
              <div key={job.id} className="admin-item">
                <div className="admin-item-content">
                  <h4>{job.title} <small style={{ fontSize: '0.8em', color: 'var(--medium-text)' }}>(Order: {job.display_order || 0})</small></h4>
                  <p>{job.type} - {job.location}</p>
                </div>
                <div className="admin-item-actions">
                  <button className="btn-sm-icon" onClick={() => moveItem('jobs', job, 'up', jobs, renderJobs)}>▲</button>
                  <button className="btn-sm-icon" onClick={() => moveItem('jobs', job, 'down', jobs, renderJobs)}>▼</button>
                  <button className="btn btn-edit" onClick={() => editJob(job.id)}>
                    Edit
                  </button>
                  <button className="btn btn-danger" onClick={() => deleteJob(job.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contacts Section */}
        <div className={`admin-section ${activeSection === 'contacts' ? 'active' : ''}`}>
          <h2>Messages (Get in Touch)</h2>
          <div className="item-list">
            {contacts.length === 0 ? <p>No messages yet.</p> : contacts.map(contact => (
              <div key={contact.id} className="admin-item">
                <div className="admin-item-content">
                  <h4>{contact.name} <small style={{ fontSize: '0.8em', color: 'var(--medium-text)' }}>({contact.email})</small></h4>
                  <p style={{ whiteSpace: 'pre-wrap', margin: '0.5rem 0' }}>{contact.message}</p>
                  <p className="admin-meta">Received: {new Date(contact.created_at).toLocaleString()}</p>
                </div>
                <div className="admin-item-actions">
                  <button className="btn btn-danger" onClick={() => deleteContact(contact.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}