import React, { useState } from 'react'
import axios from 'axios';
const Register3 = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "user"
    })

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((data) => ({ ...data, [name]: value }))
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("https://enterprise-admin-backend.onrender.com/api/auth/register", formData,
                {
                    headers: {
                        "Content-Type": "application/json"
                    },
                }

            );
        }
        catch (error) {
            console.error(
                "registration failed",
                error.response?.data || error.message
            );
        }
    }
    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Name</label>
                <input type="text"
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    placeholder='enter name'
                    required
                />

            </div>
            <div>
                <label>Email</label>
                <input type="email"
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    placeholder='enter email'
                    required
                />

            </div>
            <div>
                <label>Password</label>
                <input type="password"
                    name='password'
                    value={formData.password}
                    onChange={handleChange}
                    placeholder='enter password'
                    required
                />

            </div>
            <div>
                <label>Role</label>
                <select name='role'
                    value={formData.role}
                    onChange={handleChange}>
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                    <option value="manager">manager</option>
                </select>

            </div>
            <button type='submit'>register</button>
        </form>
    )
}

export default Register3
