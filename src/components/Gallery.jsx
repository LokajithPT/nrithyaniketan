import React from 'react';
import './Gallery.css';

const Gallery = () => {
  const galleryImages = [
    { id: 1, title: "Classical Performance", category: "performance" },
    { id: 2, title: "Training Session", category: "practice" },
    { id: 3, title: "Student Showcase", category: "students" },
    { id: 4, title: "Traditional Costume", category: "costume" },
    { id: 5, title: "Guru Shishya", category: "training" },
    { id: 6, title: "Stage Performance", category: "performance" },
    { id: 7, title: "Practice Session", category: "practice" },
    { id: 8, title: "Arangetram", category: "performance" },
    { id: 9, title: "Group Dance", category: "students" }
  ];

  const videos = [
    { id: 1, title: "Student Performance - Annual Day 2024", duration: "5:30" },
    { id: 2, title: "Bharatanatyam Basics Tutorial", duration: "10:15" },
    { id: 3, title: "Arangetram Performance Highlights", duration: "8:45" },
    { id: 4, title: "Traditional Varnam Performance", duration: "12:20" }
  ];

  return (
    <section className="section section-dark" id="gallery">
      <div className="container">
        <div className="section-title">
          <h2>Gallery</h2>
          <p>Glimpses of our journey through performances and training</p>
        </div>
        
        <div className="gallery-tabs">
          <button className="tab-btn active">Photos</button>
          <button className="tab-btn">Videos</button>
        </div>
        
        <div className="gallery-content">
          <div className="photo-gallery">
            <div className="gallery-grid">
              {galleryImages.map((image) => (
                <div className="gallery-item" key={image.id}>
                  <div className="image-placeholder">
                    <div className="placeholder-content">
                      <span className="image-icon">📸</span>
                      <p>{image.title}</p>
                      <span className="category">{image.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="video-gallery" style={{ display: 'none' }}>
            <div className="video-grid">
              {videos.map((video) => (
                <div className="video-item" key={video.id}>
                  <div className="video-placeholder">
                    <div className="placeholder-content">
                      <span className="video-icon">▶️</span>
                      <p>{video.title}</p>
                      <span className="duration">{video.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="gallery-cta">
          <div className="card">
            <h3>Share Your Memories</h3>
            <p>Have photos or videos from our classes or performances? We'd love to feature them in our gallery!</p>
            <button className="btn btn-primary">Submit Your Media</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;