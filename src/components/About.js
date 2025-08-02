import React from 'react';
import 'boxicons/css/boxicons.min.css';
import './About.css'; // Optional if you want custom styling

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h2 className="about-title">About Our Travel Planner</h2>
        <p className="about-text">
          Welcome to <strong>ExploreEase</strong>, your intelligent travel companion! Our mission is to simplify your travel experience by offering personalized trip planning, real-time route suggestions, and curated destination recommendations tailored to your preferences.
        </p>
        <p className="about-text">
          Whether you're a solo traveler, couple, or family, we help you plan your itinerary, book accommodations, discover local attractions, and stay organized — all in one place.
        </p>
        <p className="about-text">
          With a passion for adventure and a commitment to smart travel, we ensure you spend less time planning and more time exploring. Let us take the stress out of trip preparation so you can focus on the memories.
        </p>

        <div className="about-icons">
          <div className="about-icon">
            <i className='bx bx-world'></i>
            <p>Global Reach</p>
          </div>
          <div className="about-icon">
            <i className='bx bxs-plane-alt'></i>
            <p>Smart Travel Routes</p>
          </div>
          <div className="about-icon">
            <i className='bx bxs-calendar-star'></i>
            <p>Personalized Itineraries</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
