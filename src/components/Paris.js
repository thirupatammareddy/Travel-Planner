
import React from 'react';

import './Paris.css'
const Paris = () => {
  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '1rem', lineHeight: '1.6' }}>
      <h1 >A Guide to Paris</h1>
      <img
        src="https://cms.travelnoire.com/wp-content/uploads/2013/10/eiffel_tour_0.jpg"
        alt="Paris"
        style={{ width: '100%',height: 'auto', borderRadius: '8px'}}
      />
      <p>
        Paris, the enchanting capital of France, is known as the "City of Light." With its iconic landmarks, 
        romantic atmosphere, and rich history, Paris is a destination that has captured the hearts of travelers 
        for centuries.
      </p>
      <h2 >Top Attractions in Paris</h2>
      <ul >
        <li>
          <strong>Eiffel Tower:</strong> A global icon of France, the Eiffel Tower offers breathtaking views of the city 
          from its observation decks.
        </li>
        <li>
          <strong>Louvre Museum:</strong> Home to the world-famous Mona Lisa, the Louvre is the largest art museum in the world.
        </li>
        <li>
          <strong>Notre-Dame Cathedral:</strong> This masterpiece of Gothic architecture is a must-visit for history and 
          architecture enthusiasts.
        </li>
        <li>
          <strong>Montmartre:</strong> A charming district known for its artistic history, cobbled streets, and the stunning 
          Sacré-Cœur Basilica.
        </li>
      </ul>
      <h2 style={{ color: '#555' }}>Things to Do</h2>
      <p>
        From enjoying a leisurely stroll along the Seine River to savoring authentic French pastries at a local 
        café, Paris offers countless experiences. Don’t miss the chance to shop at luxury boutiques on the 
        Champs-Elysees or explore the hidden gems of the Marais district.
      </p>
      <h2 style={{ color: '#555' }}>Best Time to Visit</h2>
      <p>
        Paris is a year-round destination, but the best times to visit are during spring (April to June) and 
        fall (September to November) when the weather is pleasant, and the city is less crowded.
      </p>
      <h2 style={{ color: '#555' }}>Getting Around</h2>
      <p>
        Paris has an efficient public transportation system, including the Metro, buses, and trams. Walking and 
        cycling are also popular ways to explore the city.
      </p>
      <h2 style={{ color: '#555' }}>Local Cuisine</h2>
      <p>
        Paris is a paradise for food lovers. Indulge in classic dishes like croissants, escargots, and coq au vin, 
        and don't forget to try a fresh baguette and a selection of French cheeses.
      </p>
      <p>
        Paris is a city that promises unforgettable memories. Whether it’s your first visit or your tenth, the 
        magic of Paris will always leave you longing for more.
      </p>
    </div>
  );
};

export default Paris;
