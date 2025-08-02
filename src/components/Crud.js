import React, { useState, useEffect } from 'react';
import axios from 'axios';
import "./Crud.css"

const Crud = () => {
    const [data, setData] = useState([]);
    const [currentId, setCurrentId] = useState(null);
    const [isModelOpen, setIsModelOpen] = useState(false);
    const [modalMode, setModalMode] = useState("Insert");
    const [formData, setFormData] = useState({ id: "", name: "", email: "", password: "" });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const result = await axios.get('http://localhost:3002/api/users');
        setData(result.data);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const openModel = (mode, id = null) => {
        setModalMode(mode);
        setIsModelOpen(true);
        if (mode === "Update" && id !== null) {
            const selectedRow = data.find((item) => item.id === id);
            setFormData(selectedRow);
            setCurrentId(id);
        } else {
            setFormData({ id: "", name: "", email: "", password: "" });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (modalMode === 'Insert') {
            const { id, ...newUserData } = formData; // Exclude the id field
            await axios.post('http://localhost:3002/api/users', newUserData);
        } else if (modalMode === 'Update') {
            await axios.put(`http://localhost:3002/api/users/${currentId}`, formData);
        }
        fetchData();
        setIsModelOpen(false);
        setFormData({ id: "", name: "", email: "", password: "" });
    };

    const handleDelete = async (id) => {
        await axios.delete(`http://localhost:3002/api/users/${id}`);
        fetchData();
    };

    return (
        <div className="crud-body">
            <div className="crud-container">
                <button className="crud-button crud-insert-button" onClick={() => openModel("Insert")}>INSERT</button>

                {isModelOpen && (
                    <div className="crud-modal">
                        <div className="crud-modal-content">
                            <h3>{modalMode === 'Insert' ? 'Insert Data' : 'Update Data'}</h3>
                            <form onSubmit={handleSubmit}>
                                <div>
                                    <label>Name:</label>
                                    <input type="text" placeholder="Name" name="name" value={formData.name} onChange={handleInputChange} /><br />
                                    <label>Email:</label>
                                    <input type="email" placeholder="Email" name="email" value={formData.email} onChange={handleInputChange} /><br />
                                    <label>Password:</label>
                                    <input type="password" placeholder="Password" name="password" value={formData.password} onChange={handleInputChange} /><br />
                                </div>
                                <button type="submit">Submit</button>
                            </form>
                        </div>
                    </div>
                )}

                <div className="crud-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Password</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.name}</td>
                                    <td>{item.email}</td>
                                    <td>{item.password}</td>
                                    <td className="crud-actions">
                                        <button className="crud-read-btn crud-button" onClick={() => openModel("Read", item.id)}>Read</button>
                                        <button className="crud-update-btn crud-button" onClick={() => openModel("Update", item.id)}>Update</button>
                                        <button className="crud-delete-btn crud-button" onClick={() => handleDelete(item.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Crud;