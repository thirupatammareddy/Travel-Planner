import React from 'react';
import './Packages.css'; // Import your CSS file

const packagesData = [
  {
    name: 'Bronze',
    price: 'Rs. 9,999/-',
    image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/14/52/4e/a0/photo0jpg.jpg?w=700&h=-1&s=1',
    details: [
      '2 Star Hotel',
      '5 Nights Stay',
      'Free photo Session',
      'Friendly Tour Guide',
      '24/7 Customer Help Center',
    ],
  },
  {
    name: 'Silver',
    price: 'Rs. 19,999/-',
    image: 'https://d24l7ypac8dw56.cloudfront.net/MenuImages/06-2978-2657.jpg',
    details: [
      '3 Star Hotel',
      '7 Nights Stay',
      'Free photo Session',
      'Friendly Tour Guide',
      '24/7 Customer Help Center',
    ],
  },
  {
    name: 'Gold',
    price: 'Rs. 29,999/-',
    image: 'https://media.iceportal.com/25833/photos/8920478_XL.jpg',
    details: [
      '4 Star Hotel',
      '10 Nights Stay',
      'Breakfast and Dinner',
      'Free photo Session',
      'Friendly Tour Guide',
      '24/7 Customer Help Center',
    ],
  },
  {
    name: 'Platinum',
    price: 'Rs. 39,999/-',
    image: 'https://s1-id.alongwalker.co/wp-content/uploads/2024/07/image-hotel-platinum-tunjungan-surabaya-akomodasi-dengan-fasilitas-super-mewah-mulai-rp656-279-4273fa3fec0a9b06744891c56575c6c2.jpg',
    details: [
      '5 Star Hotel',
      '14 Nights Stay',
      'Breakfast, Lunch and Dinner',
      'Bonfire',
      'Free photo Session',
      'Friendly Tour Guide',
      '24/7 Customer Help Center',
    ],
  },
];

function Packages() {
  return (
    <div className="packages-container">
      <h1>Packages</h1>
      <div className="package-grid">
        {packagesData.map((packageData) => (
          <div className="package-card" key={packageData.name}>
            <img src={packageData.image} alt={packageData.name} />
            <div className="package-details">
              <h2>{packageData.name}</h2>
              <h3>{packageData.price}</h3>
              <ul>
                {packageData.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Packages;