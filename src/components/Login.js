import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
    const [roll, setRoll] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("student");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (roll && password) {
            onLogin({ roll, role });
        } else {
            alert("Please enter Roll, Password and Role");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2 className="login-title">Student Management System</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Roll Number"
                        value={roll}
                        onChange={(e) => setRoll(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <select value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="student">Student</option>
                        <option value="professor">Professor</option>
                    </select>
                    <button type="submit">Login</button>
                </form>
            </div>
        </div>
    );
}

export default Login;
