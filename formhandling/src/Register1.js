import axios from 'axios';
import React, { useState } from 'react'

const Register1 = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "user",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((data) => ({ ...data, [name]: value, }))
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // when we submit form, it refresh the page because it is default html behaviour,
        // if we dont want automtic reload the page, then we use preventdefault


        try {
            const response = await axios.post("https://enterprise-admin-backend.onrender.com/api/auth/register", formData,
                {
                    headers: {
                        "Content-Type": "application/json",

                    },
                }
            );
        } catch (error) {
            console.error(
                "Registration failed",
                error.response?.data || error.message
            );
        }
        // We use optional chaining to safely access backend error data, and logical OR to provide a fallback 
        // message so the app never crashes and always shows a meaningful error.
    }
    return (

        <form onSubmit={handleSubmit}>
            <div>
                <label>Name</label>
                <input type="text"
                    name='name'
                    placeholder='enter name'
                    value={formData.name}
                    onChange={handleChange}
                    required />

            </div>
            <div>
                <label>Email</label>
                <input type="email"
                    name='email'
                    placeholder='enter email'
                    value={formData.email}
                    onChange={handleChange}
                    required />

            </div>
            <div>
                <label>Password</label>
                <input type="password"
                    name='password'
                    placeholder='enter password'
                    value={formData.password}
                    onChange={handleChange}
                    required />

            </div>
            <div>
                <label>Role</label>
                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >

                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                    <option value="manager">Manager</option>
                </select>

            </div>

            <button type='submit'>Register</button>
        </form>

    )
}

export default Register1
