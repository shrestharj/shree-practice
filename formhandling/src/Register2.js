import React, { useState } from 'react'
import axios from 'axios';
const Register2 = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "user"
    })


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((data) => ({ ...data, [name]: value, }))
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
        } catch (error) {
            console.error(
                "Registration failed",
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
                    placeholder='enter name'
                    onChange={handleChange}
                    required />
            </div>


            <div>
                <label>Email</label>
                <input type="email"
                    name='email'
                    value={formData.email}
                    placeholder='enter email'
                    onChange={handleChange}
                    required />
            </div>


            <div>
                <label>Password</label>
                <input type="password"
                    name='password'
                    value={formData.password}
                    placeholder='enter password'
                    onChange={handleChange}
                    required />
            </div>


            <div>
                <label>Role</label>
                <select name="role"
                    onChange={handleChange}
                    value={formData.role}>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                    <option value="manager">Manager</option>

                </select>
            </div>


            <button type='submit'>Register</button>
        </form>
    )
}

export default Register2
