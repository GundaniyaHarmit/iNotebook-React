import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ showAlert }) => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: credentials.email, password: credentials.password })
      });

      const json = await response.json();
      console.log(json);

      if (json.success) {
        // Save token
        localStorage.setItem("token", json.authtoken);
        navigate("/"); 
        showAlert("Logged in successfully", "success");
      } else {
        showAlert("Invalid Details", "danger");
      }
    } catch (error) {
      console.error("Login error:", error);
      showAlert("Something went wrong", "danger");
    }
  };

  const onChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container mt-3">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label"> Email address </label>
          <input type="email" className="form-control" name="email" id="email" value={credentials.email} onChange={onChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label"> Password </label>
          <input type="password" className="form-control" name="password" id="password" value={credentials.password} onChange={onChange} required />
        </div>
        <button type="submit" className="btn btn-primary"> Login </button>
      </form>
    </div>
  );
};

export default Login;