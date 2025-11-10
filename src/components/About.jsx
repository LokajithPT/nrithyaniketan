import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-title">
          <h2>About Nrithya Niketan</h2>
          <p>Discover our rich heritage and commitment to preserving Bharatanatyam</p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <h3>Our Philosophy</h3>
            <p>
              At Nritya Niketan, we believe that Bharatanatyam is not just a dance form but a spiritual journey 
              that connects the body, mind, and soul. Founded with the vision of preserving and propagating this 
              ancient art form, our school is dedicated to nurturing talent while maintaining the authenticity 
              and traditional values of Bharatanatyam.
            </p>
            
            <h3>Our Mission</h3>
            <p>
              To provide authentic training in Bharatanatyam following the guru-shishya parampara, 
              ensuring that every student not only learns the technical aspects but also understands the 
              cultural and spiritual significance of this divine art form.
            </p>
            
            <h3>Our Gurus</h3>
            <div className="guru-section">
              <div className="guru-card">
                <h4>Smt. N. Kalaivani Jayakumar</h4>
                <p><strong>Founder - Nrithya Niketan</strong></p>
                <p>Trained under Vidushi Smt. Mrudula Rai for 8 years with 5 levels of Prayathnam exams completion. Currently pursuing diploma in Bharatanatyam from Global Academy while running Nrithya Niketan with 30+ students.</p>
              </div>
              <div className="guru-card">
                <h4>Gayathri Jayakumar</h4>
                <p><strong>Faculty & Performer</strong></p>
                <p>Disciple of Guru Vidhushi Smt. Mrudula Rai with 15 years of Bharatanatyam training, completed Arangetram in August 2023. Graduated PGDM in Bharatanatyam from Global Academy with First Class distinction.</p>
              </div>
            </div>
            
          </div>
          
          <div className="about-features">
            <div className="card">
              <h3>Traditional Training</h3>
              <p>Learn Bharatanatyam in its purest form following ancient traditions and methodologies.</p>
            </div>
            <div className="card">
              <h3>Expert Guidance</h3>
              <p>Train under experienced gurus who have dedicated their lives to this art form.</p>
            </div>
            <div className="card">
              <h3>Stage Performance</h3>
              <p>Get opportunities to perform in prestigious events and showcase your talent.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;