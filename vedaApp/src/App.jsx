import React, { useState } from 'react';
import { User, Phone, Mail, MapPin, ArrowRight, Leaf, Shield, Truck, Star } from 'lucide-react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = (page) => {
    setCurrentPage(page);
  };

  // Header Component
  const Header = () => (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <div className="logo-circle">
            <Leaf className="logo-icon" />
          </div>
          <h1 className="logo-text">VEDA</h1>
        </div>
        
        <nav className="nav-desktop">
          <button 
            onClick={() => navigate('home')}
            className={`nav-link ${currentPage === 'home' ? 'nav-link-active' : ''}`}
          >
            Home
          </button>
          <button 
            onClick={() => navigate('products')}
            className={`nav-link ${currentPage === 'products' ? 'nav-link-active' : ''}`}
          >
            Products
          </button>
          <button 
            onClick={() => navigate('contact')}
            className={`nav-link ${currentPage === 'contact' ? 'nav-link-active' : ''}`}
          >
            Contact Us
          </button>
        </nav>

        <div className="auth-section">
          {!isLoggedIn ? (
            <>
              <button 
                onClick={() => navigate('login')}
                className="btn-outline"
              >
                Login
              </button>
              <button 
                onClick={() => navigate('signup')}
                className="btn-primary"
              >
                Sign Up
              </button>
            </>
          ) : (
            <div className="user-info">
              <User className="user-icon" />
              <span className="welcome-text">Welcome, User</span>
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="logout-btn"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );

  // Home Page Component
  const HomePage = () => (
    <div className="page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h2 className="hero-title">Revolutionizing Agriculture</h2>
            <p className="hero-text">
              Empowering farmers with innovative solutions for sustainable and profitable farming. 
              Join VEDA's mission to transform agriculture through technology and expertise.
            </p>
            <div className="hero-buttons">
              <button 
                onClick={() => navigate('products')}
                className="btn-hero-primary"
              >
                Explore Products <ArrowRight className="btn-icon" />
              </button>
              <button 
                onClick={() => navigate('contact')}
                className="btn-hero-secondary"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h3 className="section-title">Why Choose VEDA?</h3>
            <p className="section-text">
              We provide comprehensive agricultural solutions backed by cutting-edge technology and years of expertise.
            </p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon green">
                <Leaf className="icon" />
              </div>
              <h4 className="feature-title">Sustainable Solutions</h4>
              <p className="feature-text">Eco-friendly farming practices that protect the environment while maximizing yield.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon blue">
                <Shield className="icon" />
              </div>
              <h4 className="feature-title">Quality Assured</h4>
              <p className="feature-text">Premium quality products with guaranteed results and comprehensive support.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon orange">
                <Truck className="icon" />
              </div>
              <h4 className="feature-title">Fast Delivery</h4>
              <p className="feature-text">Quick and reliable delivery to ensure your farming schedule stays on track.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Happy Farmers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Products</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Success Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  // Products Page Component
  const ProductsPage = () => (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h2 className="page-title">Our Products</h2>
          <p className="page-text">
            Discover our comprehensive range of agricultural products designed to boost your farm's productivity.
          </p>
        </div>

        <div className="products-grid">
          {[
            { name: 'Organic Seeds', price: '$29.99', category: 'Seeds' },
            { name: 'Premium Fertilizers', price: '$45.99', category: 'Nutrition' },
            { name: 'Bio Pesticides', price: '$39.99', category: 'Protection' },
            { name: 'Smart Irrigation', price: '$199.99', category: 'Equipment' },
            { name: 'Soil Enhancers', price: '$35.99', category: 'Soil Care' },
            { name: 'Greenhouse Kits', price: '$299.99', category: 'Infrastructure' }
          ].map((product, index) => (
            <div key={index} className="product-card">
              <div className="product-image">
                <Leaf className="product-icon" />
              </div>
              <div className="product-info">
                <div className="product-header">
                  <span className="product-category">{product.category}</span>
                  <div className="product-rating">
                    <Star className="star-icon" />
                    <span className="rating-text">4.8</span>
                  </div>
                </div>
                <h3 className="product-title">{product.name}</h3>
                <p className="product-description">High-quality agricultural solution for optimal results.</p>
                <div className="product-footer">
                  <span className="product-price">{product.price}</span>
                  <button className="btn-cart">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Contact Page Component
  const ContactPage = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });

    const handleInputChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };

    const handleSubmit = () => {
      alert('Thank you for your message! We will get back to you soon.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    return (
      <div className="page">
        <div className="container">
          <div className="page-header">
            <h2 className="page-title">Contact Us</h2>
            <p className="page-text">
              Get in touch with our agricultural experts. We're here to help you succeed.
            </p>
          </div>

          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-card">
              <h3 className="form-title">Send us a message</h3>
              <div className="form-group">
                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="5"
                    className="form-textarea"
                    required
                  ></textarea>
                </div>
                <button
                  onClick={handleSubmit}
                  className="btn-submit"
                >
                  Send Message
                </button>
              </div>
            </div>

            {/* Contact Information */}
            <div className="contact-info">
              <div className="contact-info-card">
                <h3 className="contact-title">Get in Touch</h3>
                <div className="contact-items">
                  <div className="contact-item">
                    <div className="contact-icon green">
                      <Phone className="icon" />
                    </div>
                    <div className="contact-details">
                      <div className="contact-label">Phone</div>
                      <div className="contact-value">+1 (555) 123-4567</div>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon green">
                      <Mail className="icon" />
                    </div>
                    <div className="contact-details">
                      <div className="contact-label">Email</div>
                      <div className="contact-value">info@veda.com</div>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon green">
                      <MapPin className="icon" />
                    </div>
                    <div className="contact-details">
                      <div className="contact-label">Address</div>
                      <div className="contact-value">123 Farm Road, Agricultural District</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hours-card">
                <h3 className="hours-title">Business Hours</h3>
                <div className="hours-list">
                  <div className="hours-item">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span>Saturday</span>
                    <span>9:00 AM - 4:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Login Page Component
  const LoginPage = () => {
    const [loginData, setLoginData] = useState({ email: '', password: '' });

    const handleLogin = () => {
      setIsLoggedIn(true);
      navigate('home');
      alert('Login successful!');
    };

    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-icon">
              <User className="icon" />
            </div>
            <h2 className="auth-title">Welcome Back</h2>
            <p className="auth-subtitle">Sign in to your VEDA account</p>
          </div>

          <div className="auth-form">
            <div className="form-field">
              <label className="form-label">Email</label>
              <input
                type="email"
                value={loginData.email}
                onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                className="form-input"
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label">Password</label>
              <input
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                className="form-input"
                required
              />
            </div>
            <button
              onClick={handleLogin}
              className="btn-auth"
            >
              Sign In
            </button>
          </div>

          <div className="auth-footer">
            <p className="auth-link-text">
              Don't have an account?{' '}
              <button
                onClick={() => navigate('signup')}
                className="auth-link"
              >
                Sign up here
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  };

  // Signup Page Component
  const SignupPage = () => {
    const [signupData, setSignupData] = useState({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    });

    const handleSignup = () => {
      if (signupData.password !== signupData.confirmPassword) {
        alert('Passwords do not match!');
        return;
      }
      alert('Account created successfully! Please login.');
      navigate('login');
    };

    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-icon">
              <User className="icon" />
            </div>
            <h2 className="auth-title">Join VEDA</h2>
            <p className="auth-subtitle">Create your account today</p>
          </div>

          <div className="auth-form">
            <div className="form-field">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                value={signupData.name}
                onChange={(e) => setSignupData({...signupData, name: e.target.value})}
                className="form-input"
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label">Email</label>
              <input
                type="email"
                value={signupData.email}
                onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                className="form-input"
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label">Password</label>
              <input
                type="password"
                value={signupData.password}
                onChange={(e) => setSignupData({...signupData, password: e.target.value})}
                className="form-input"
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                value={signupData.confirmPassword}
                onChange={(e) => setSignupData({...signupData, confirmPassword: e.target.value})}
                className="form-input"
                required
              />
            </div>
            <button
              onClick={handleSignup}
              className="btn-auth"
            >
              Create Account
            </button>
          </div>

          <div className="auth-footer">
            <p className="auth-link-text">
              Already have an account?{' '}
              <button
                onClick={() => navigate('login')}
                className="auth-link"
              >
                Sign in here
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  };

  // Footer Component
  const Footer = () => (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="footer-logo-circle">
                <Leaf className="footer-logo-icon" />
              </div>
              <h3 className="footer-logo-text">VEDA</h3>
            </div>
            <p className="footer-description">
              Empowering farmers with innovative agricultural solutions for a sustainable future.
            </p>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><button onClick={() => navigate('home')} className="footer-link">Home</button></li>
              <li><button onClick={() => navigate('products')} className="footer-link">Products</button></li>
              <li><button onClick={() => navigate('contact')} className="footer-link">Contact</button></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-title">Support</h4>
            <ul className="footer-links">
              <li><span className="footer-text">Help Center</span></li>
              <li><span className="footer-text">FAQ</span></li>
              <li><span className="footer-text">Terms of Service</span></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-title">Contact Info</h4>
            <ul className="footer-links">
              <li className="footer-text">info@veda.com</li>
              <li className="footer-text">+1 (555) 123-4567</li>
              <li className="footer-text">123 Farm Road</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="footer-copyright">© 2025 VEDA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );

  // Main App Render
  const renderCurrentPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage />;
      case 'products':
        return <ProductsPage />;
      case 'contact':
        return <ContactPage />;
      case 'login':
        return <LoginPage />;
      case 'signup':
        return <SignupPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app">
      <Header />
      {renderCurrentPage()}
      <Footer />
    </div>
  );
};

export default App;