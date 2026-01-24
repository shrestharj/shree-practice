import React from 'react'
import axios from 'axios';

const Register = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "user",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post("https://enterprise-admin-backend.onrender.com/api/auth/register", formData,

                {
                    headers: {
                        "content-Type": "application/json",
                    },
                }
            );


        }
        catch (error) {
            console.error(
                "registration failed:",
                error.response?.data || error.message
            );
        }
    };
    return (
        <form onSubmit={handleSubmit} style={{ width: "300px" }}>
            <div>
                <label>Name</label>
                <input
                    type="text"
                    name="name"
                    placeholder='Enter name'
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>

            <div>
                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    placeholder='Enter email'
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </div>

            <div>
                <label>Password</label>
                <input
                    type="password"
                    name="password"
                    placeholder='Enter password'
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
            </div>

            <div>
                <label>Role</label>
                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >
                    <option value="user">user</option>
                    <option value="admin">Admin</option>
                    <option value="manager">Manager</option>
                </select>
            </div>

            <button type='submit'>Register</button>

        </form>
    )
}

export default Register
