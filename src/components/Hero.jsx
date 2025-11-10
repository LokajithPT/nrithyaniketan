import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Nrithya Niketan</h1>
        <p>School of Dance</p>
        <p>Experience the divine art of Bharatanatyam</p>
        <div className="hero-buttons">
          <a href="#classes" className="btn btn-primary">Join Classes</a>
          <a href="#about" className="btn btn-secondary">Learn More</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;