import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
    let navigate = useNavigate();
    let location = useLocation();

    // Initialize with empty user info
    const [user, setUser] = useState({ name: "", email: "" });

    useEffect(() => {
        // Check if token exists
        const token = localStorage.getItem('token');
        if (token) {
            // Assuming user info is stored in localStorage as JSON
            const userData = JSON.parse(localStorage.getItem('name'));
            if (userData) setUser(userData);
        } else {
            // If no token, reset user
            setUser({ name: "", email: "" });
        }
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate("/login");
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">

                <img
                    src="https://png.pngtree.com/png-vector/20240515/ourmid/pngtree-open-book-logo-png-image_12467719.png"
                    alt="logo"
                    width="40"
                    className="mx-2"
                />
                <Link className="navbar-brand" to="/">iNotebook</Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">

                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className={`nav-link ${location.pathname === "/" ? "active" : ""}`} to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={`nav-link ${location.pathname === "/about" ? "active" : ""}`} to="/about">About</Link>
                        </li>
                    </ul>

                    {!localStorage.getItem('token') ? (
                        <form className="d-flex">
                            <Link className="btn btn-primary mx-2" to="/login">Login</Link>
                            <Link className="btn btn-primary mx-2" to="/signup">Sign Up</Link>
                        </form>
                    ) : (
                        <div className="d-flex align-items-center">
                            <div className="text-light me-3">
                                <img
                                    src="https://i.pinimg.com/736x/07/66/d1/0766d183119ff92920403eb7ae566a85.jpg" alt="logo" width="40" className="mx-2" />
                                <div>{user.name}</div>
                                <div>{user.email}</div>
                            </div>
                            <button onClick={handleLogout} className="btn btn-danger">Logout</button>
                        </div>
                    )}

                </div>
            </div>
        </nav>
    )
}

export default Navbar;