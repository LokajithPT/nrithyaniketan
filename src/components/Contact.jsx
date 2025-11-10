import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if all required fields are filled
    if (formData.name && formData.email && formData.message) {
      // Send to WhatsApp
      const whatsappMessage = `*New Contact Form Submission*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone || 'Not provided'}\n*Message:* ${formData.message}`;
      const whatsappUrl = `https://wa.me/919025087496?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappUrl, '_blank');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
    } else {
      alert('Please fill in all required fields (Name, Email, and Message).');
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-title">
          <h2>Contact Us</h2>
          <p>Get in touch to start your Bharatanatyam journey</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-form">
            <div className="card">
              <h3>Send us a Message</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
          </div>
          
          <div className="contact-info">
            <div className="info-card">
              <h3>Visit Us</h3>
              <div className="info-item">
                <span className="icon">📍</span>
                <div>
                  <h4>Address</h4>
                  <p>Mahalakshmi Temple, Near Vellalore Bus Stop,<br />Vellalore</p>
                  <a href="https://www.google.com/maps/search/Arulmigu+Mahalakshmi+Amman+Temple,+Near+Vellalore+Bus+Stop,+Vellalore,+Coimbatore-+641111/@11.4087362,76.3870698,10z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI1MTEwNC4xIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="location-link">
                    View on Google Maps
                  </a>
                </div>
              </div>
              <div className="info-item">
                <span className="icon">🕐</span>
                <div>
                  <h4>Studio Hours</h4>
                  <p>Friday & Saturday: 5:00 PM - 8:30 PM<br />Sunday: Morning Classes</p>
                </div>
              </div>
              <div className="info-item">
                <span className="icon">📞</span>
                <div>
                  <h4>Phone</h4>
                  <p>+91 90250 87496</p>
                </div>
              </div>
            </div>
            
            <div className="info-card">
              <h3>Connect with Us</h3>
              <div className="info-item">
                <span className="icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <p>kalaijaykay@gmail.com</p>
                </div>
              </div>
              <div className="info-item">
                <span className="icon">
                  <img src="/images/instagram-logo.png" alt="Instagram" className="social-logo" />
                </span>
                <div>
                  <h4>Instagram</h4>
                  <p>@nrithya_niketan._</p>
                </div>
              </div>
              <div className="info-item">
                <span className="icon">
                  <img src="/images/whatsapp-logo.png" alt="WhatsApp" className="social-logo" />
                </span>
                <div>
                  <h4>WhatsApp</h4>
                  <p>+91 90250 87496</p>
                </div>
              </div>
              <div className="social-links">
                <a href="https://www.instagram.com/nrithya_niketan._" target="_blank" rel="noopener noreferrer" className="social-link">
                  Instagram
                </a>
                <a href="https://wa.me/919025087496" target="_blank" rel="noopener noreferrer" className="social-link">
                  WhatsApp
                </a>
                <a href="mailto:kalaijaykay@gmail.com" target="_blank" rel="noopener noreferrer" className="social-link">
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;