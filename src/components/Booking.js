import React, { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./Booking.css";

const destinationsData = [
    { id: 1, name: "Maldives", price: "₹19,999/-" },
    { id: 2, name: "Himalayas", price: "₹29,999/-" },
    { id: 3, name: "Paris", price: "₹50,000/-" },
    { id: 4, name: "Kyoto", price: "₹20,000/-" },
];

const Booking = () => {
    const { id } = useParams();
    const destination = destinationsData.find((dest) => dest.id === parseInt(id));

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:5000/bookings", {
                ...formData,
                destination: destination.name,
                price: destination.price,
            });
            alert(response.data.message);
        } catch (error) {
            alert("Error booking trip");
        }
    };

    if (!destination) {
        return <h2>Destination not found</h2>;
    }

    return (
        <div className="booking-form-container">
            <h2>Book Your Trip to {destination.name}</h2>
            <p>Price: {destination.price}</p>
            <form className="booking-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Name:</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="phone">Phone:</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
                </div>
                <button type="submit" className="submit-button">Confirm Booking</button>
            </form>
        </div>
    );
};

export default Booking;
