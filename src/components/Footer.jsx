import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Nrithya Niketan</h3>
            <p>Preserving the divine art of Bharatanatyam through authentic training and performances.</p>
          </div>
          <div className="footer-section">
            <h3>Contact Info</h3>
            <p>📞 +91 90250 87496</p>
            <p>📧 kalaijaykay@gmail.com</p>
            <p>📍 Mahalakshmi Temple, Near Vellalore Bus Stop, Vellalore</p>
          </div>
          <div className="footer-section">
            <h3>Follow Us</h3>
            <p>Instagram: @nrithya_niketan._</p>
            <p>WhatsApp: +91 90250 87496</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Nrithya Niketan School of Dance. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;