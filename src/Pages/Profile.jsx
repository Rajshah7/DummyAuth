import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { logout } from "../AuthSlice/AuthSlice";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Profile() {

    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {

        const fetchData = async () => {

            try {
                // Get user data from localStorage
                const localUser = JSON.parse(
                    localStorage.getItem("user")
                );

                if (!localUser?.id) {
                    navigate("/");
                    return;
                }

                const response = await fetch(
                    `https://dummyjson.com/users/${localUser.id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localUser.token}`
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error("Unable to fetch user profile");
                }

                const data = await response.json();

                setUserData(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

    }, [navigate]);

    function handleLogout() {
        localStorage.removeItem("user");
        dispatch(logout());
        navigate("/");
    }

    if (loading) {
        return (
            <div className="status-container">
                <div className="spinner"></div>
                <p>Loading profile...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="status-container">
                <p className="error-message">{error}</p>
                <button onClick={handleLogout}>Back to Login</button>
            </div>
        );
    }

    if (!userData) {
        return null;
    }

    return (
        <div className="profile-container">

            <div className="profile-card">

                <div className="profile-header">

                    <img
                        src={userData.image}
                        alt={userData.firstName}
                        className="profile-image"
                    />

                    <div>
                        <h1>
                            {userData.firstName} {userData.lastName}
                        </h1>
                        <p>{userData.email}</p>
                        <span className="profile-status">
                            Active Account
                        </span>
                    </div>

                </div>

                <hr />

                <h2>Personal Information</h2>

                <div className="profile-grid">

                    <div className="profile-info">
                        <span>First Name</span>
                        <p>{userData.firstName}</p>
                    </div>

                    <div className="profile-info">
                        <span>Last Name</span>
                        <p>{userData.lastName}</p>
                    </div>

                    <div className="profile-info">
                        <span>Username</span>
                        <p>{userData.username}</p>
                    </div>

                    <div className="profile-info">
                        <span>Email</span>
                        <p>{userData.email}</p>
                    </div>

                    <div className="profile-info">
                        <span>Phone</span>
                        <p>{userData.phone}</p>
                    </div>

                    <div className="profile-info">
                        <span>Gender</span>
                        <p>{userData.gender}</p>
                    </div>

                    <div className="profile-info">
                        <span>Age</span>
                        <p>{userData.age}</p>
                    </div>

                    <div className="profile-info">
                        <span>Birth Date</span>
                        <p>{userData.birthDate}</p>
                    </div>

                    <div className="profile-info">
                        <span>University</span>
                        <p>{userData.university}</p>
                    </div>

                    <div className="profile-info">
                        <span>Company</span>
                        <p>{userData.company?.name}</p>
                    </div>

                    <div className="profile-info">
                        <span>City</span>
                        <p>{userData.address?.city}</p>
                    </div>

                    <div className="profile-info">
                        <span>State</span>
                        <p>{userData.address?.state}</p>
                    </div>

                </div>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </div>
    );
}