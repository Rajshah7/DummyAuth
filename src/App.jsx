import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginData } from "./AuthSlice/AuthSlice";
import { Routes, Route, useNavigate } from "react-router-dom";
import Profile from "./Pages/Profile";
import "./App.css";

export default function App() {
    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    async function login(e) {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                "https://dummyjson.com/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: formData.username,
                        password: formData.password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            const user = {
                id: data.id,
                token: data.accessToken
            };

            // Save authentication data
            localStorage.setItem("user", JSON.stringify(user));

            // Update Redux state
            dispatch(loginData(user));

            // Redirect to profile
            navigate("/profile");

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Routes>
            <Route
                path="/"
                element={
                    <div className="login-container">
                        <div className="login-card">

                            <div className="login-heading">
                                <h1>Welcome Back</h1>
                                <p>Login to access your account</p>
                            </div>

                            <form onSubmit={login}>

                                <div className="form-group">
                                    <label>Username</label>
                                    <input
                                        type="text"
                                        name="username"
                                        placeholder="Enter username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="Enter password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                {error && (
                                    <p className="error-message">
                                        {error}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="login-button"
                                    disabled={loading}
                                >
                                    {loading ? "Logging in..." : "Login"}
                                </button>

                            </form>

                            <div className="demo-credentials">
                                <p>Demo Credentials</p>
                                <span>Username: atuny0</span>
                                <span>Password: 9uQFF1Lh</span>
                            </div>

                        </div>
                    </div>
                }
            />

            <Route path="/profile" element={<Profile />} />
        </Routes>
    );
}