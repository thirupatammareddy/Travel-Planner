
import React from 'react';
import './Rockies.css'; 

const Rockies = () => {
  return (
    <div className="blog-container">
      <h1>Adventure in the Rockies</h1>
      <img
        src="https://www.twowanderingsoles.com/wp-content/uploads/2020/09/Rocky-Mountain-Naitonal-Park-Colorado-2-1024x683.jpg"
        alt="Rocky Mountains"
        style={{ width: '100%', height: 'auto', borderRadius: '10px' }}
      />
      <p>
        The Rocky Mountains, often known simply as the Rockies, are a major mountain range in western North America. Spanning over 3,000 miles, they offer breathtaking landscapes, from snow-capped peaks to lush valleys.
      </p>
      <p>
        If you’re an outdoor enthusiast, the Rockies are a dream destination. With opportunities for hiking, rock climbing, skiing, and wildlife watching, there’s something for everyone. 
      </p>
      <h2>Top Experiences in the Rockies</h2>
      <ul>
        <li><strong>Hiking Trails:</strong> Explore famous trails like Emerald Lake in Colorado or Lake Agnes in Alberta.</li>
        <li><strong>National Parks:</strong> Visit iconic parks such as Rocky Mountain National Park in the USA and Banff National Park in Canada.</li>
        <li><strong>Wildlife Watching:</strong> Spot animals like elk, bighorn sheep, and even grizzly bears in their natural habitat.</li>
        <li><strong>Winter Sports:</strong> Enjoy world-class skiing and snowboarding in resorts like Aspen and Whistler.</li>
      </ul>
      <p>
        Whether you're looking for an adrenaline-pumping adventure or a serene escape into nature, the Rockies offer an unforgettable experience.
      </p>
    </div>
  );
};

export default Rockies;
