import React from 'react';
import './Classes.css';

const Classes = () => {
  const courses = [
    {
      title: "Beginner Level",
      age: "5+ years",
      duration: "6 months",
      description: "Introduction to basic adavus, hand gestures, and fundamental movements.",
      topics: ["Basic Adavus", "Hand Mudras", "Simple Abhinaya", "Rhythm Basics"]
    },
    {
      title: "Intermediate Level",
      age: "8+ years",
      duration: "1 year",
      description: "Advanced adavus, beginning of items, and expression techniques.",
      topics: ["Advanced Adavus", "Alarippu", "Jathiswaram", "Basic Abhinaya"]
    },
    {
      title: "Advanced Level",
      age: "10+ years",
      duration: "2 years",
      description: "Complete margam, advanced abhinaya, and performance preparation.",
      topics: ["Varnam", "Padams", "Thillana", "Advanced Abhinaya"]
    },
    {
      title: "Arangetram Training",
      age: "12+ years",
      duration: "1 year",
      description: "Intensive training for solo debut performance.",
      topics: ["Complete Margam", "Stage Presence", "Costume & Makeup", "Theoretical Knowledge"]
    }
  ];

  const schedule = [
    { day: "Friday", time: "5:00 PM - 8:30 PM" },
    { day: "Saturday", time: "5:00 PM - 8:30 PM" },
    { day: "Sunday", time: "Morning Classes" }
  ];

  return (
    <section className="section classes-section" id="classes">
      <div className="container">
        <div className="section-title">
          <h2>Our Classes</h2>
          <p>Comprehensive training programs for all age groups and skill levels</p>
        </div>
        
        <div className="classes-grid">
          {courses.map((course, index) => (
            <div className="card class-card" key={index}>
              <h3>{course.title}</h3>
              <div className="class-meta">
                <span className="age-group">Age: {course.age}</span>
              </div>
              <p>{course.description}</p>
              <div className="topics">
                <h4>Topics Covered:</h4>
                <ul>
                  {course.topics.map((topic, idx) => (
                    <li key={idx}>{topic}</li>
                  ))}
                </ul>
              </div>
              <a href="#contact" className="btn btn-primary">Enroll Now</a>
            </div>
          ))}
        </div>
        
        <div className="schedule-section">
          <h3>Class Schedule</h3>
          <div className="schedule-grid">
            {schedule.map((item, index) => (
              <div className="schedule-card" key={index}>
                <div className="schedule-day">{item.day}</div>
                <div className="schedule-time">{item.time}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="enrollment-info">
          <div className="card">
            <h3>Admission Information</h3>
            <p>New admissions are open throughout the year. Students can join at any time based on their skill level.</p>
            <div className="enrollment-details">
              <div className="detail-item">
                <h4>Monthly Fee</h4>
                <p>₹1,000 for all levels</p>
              </div>
              <div className="detail-item">
                <h4>Dress Code</h4>
                <p>Salwar Kameez or Practice Sari with dupatta</p>
              </div>
              <div className="detail-item">
                <h4>Online Classes</h4>
                <p>Available for students who cannot attend in-person classes</p>
              </div>
            </div>
            <a href="#contact" className="btn btn-secondary">Contact for Admission</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Classes;