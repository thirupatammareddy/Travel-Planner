import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Destinations.css';

const destinationsData = [
    { id: 1, name: 'Maldives', description: 'A tropical paradise with crystal-clear waters.', price: '₹19,999/-', image: 'https://tse1.mm.bing.net/th?id=OIP.OBcGEVNgq5wFDMTYg80DuwHaEK&pid=Api&P=0&h=180' },
    { id: 2, name: 'Himalayas', description: 'Majestic mountain ranges for adventure seekers.', price: '₹29,999/-', image: 'https://wallpaperaccess.com/full/2764248.jpg' },
    { id: 3, name: 'Paris', description: 'Explore the city of love and lights.', price: '₹50,000/-', image: 'https://tse2.mm.bing.net/th?id=OIP._sn_nCwDRRhGVPkjafnmuQHaEJ&pid=Api&P=0&h=180' },
    { id: 4, name: 'Kyoto', description: 'Discover Japan’s cultural heart with stunning temples.', price: '₹20,000/-', image: 'https://tse3.mm.bing.net/th?id=OIP.RdaS37WVpaV7nWcbqW9HCAAAAA&pid=Api&P=0&h=180' },
];

const Destinations = () => {
    const navigate = useNavigate();

    const handleBookNow = (id) => {
        navigate(`/booking/${id}`);
    };

    return (
        <div className="destinations-container">
            <h2>Explore Our Top Trips</h2>
            <div className="destinations-grid">
                {destinationsData.map((destination) => (
                    <div key={destination.id} className="destination-card">
                        <img src={destination.image} alt={destination.name} className="destination-image" />
                        <div className="destination-details">
                            <h3>{destination.name}</h3>
                            <p>{destination.description}</p>
                            <p className="destination-price">Starting at: {destination.price}</p>
                            <button onClick={() => handleBookNow(destination.id)} className="book-button">
                                Book Now
                            </button>
                            
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Destinations;
