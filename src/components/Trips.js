import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Trips.css';

const tripsData = [
    { id: 1, name: 'Maldives', description: 'A tropical paradise with crystal-clear waters.', price: '₹19,999/-', image: 'https://tse1.mm.bing.net/th?id=OIP.OBcGEVNgq5wFDMTYg80DuwHaEK&pid=Api&P=0&h=180' },
    { id: 2, name: 'Himalayas', description: 'Majestic mountain ranges for adventure seekers.', price: '₹29,999/-', image: 'https://wallpaperaccess.com/full/2764248.jpg' },
    { id: 3, name: 'Paris', description: 'Explore the city of love and lights.', price: '₹50,000/-', image: 'https://tse2.mm.bing.net/th?id=OIP._sn_nCwDRRhGVPkjafnmuQHaEJ&pid=Api&P=0&h=180' },
    { id: 4, name: 'Kyoto', description: 'Discover Japan’s cultural heart with stunning temples.', price: '₹20,000/-', image: 'https://tse3.mm.bing.net/th?id=OIP.RdaS37WVpaV7nWcbqW9HCAAAAA&pid=Api&P=0&h=180' },
];

const Trips = () => {
    const navigate = useNavigate();

    const handleBookNow = (id) => {
        navigate(`/booking/${id}`);
    };

    return (
        <div className="trips-container">
            <h2>Explore Our Top Trips</h2>
            <div className="trips-grid">
                {tripsData.map((trip) => (
                    <div key={trip.id} className="trip-card">
                        <img src={trip.image} alt={trip.name} className="trip-image" />
                        <div className="trip-details">
                            <h3>{trip.name}</h3>
                            <p>{trip.description}</p>
                            <p className="trip-price">Starting at: {trip.price}</p>
                            <button onClick={() => handleBookNow(trip.id)} className="book-button">
                                Book Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Trips;
