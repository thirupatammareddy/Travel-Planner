// src/components/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const featuredDestinations = [
    { id: 1, name: 'Paris', description: 'City of Light', image:'paris.jpg'},
    { id: 2, name: 'New York', description: 'The Big Apple', image: 'newyork.jpg' },
    { id: 3, name: 'Tokyo', description: 'Land of the Rising Sun', image: 'tokyo.jpg' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <h1>Explore the World with Our Travel Planner</h1>
        <p>Plan your next adventure, discover new destinations, and make your dream trip come true!</p>
        <Link to="/packages" className="cta-button">Start Planning</Link>
      </section>

     

      {/* Call to Action */}
      <section className="cta-section">
        <h2>Ready to start your journey?</h2>
        <p>Join us today and plan your dream vacation!</p>
        <Link to="/register" className="cta-button">Sign Up Now</Link>
      </section>
    </div>
    
  );
};

export default Home;
