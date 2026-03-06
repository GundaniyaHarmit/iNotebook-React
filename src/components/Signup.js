import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = (props) => {

  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
    cpassword: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, password } = credentials;

    const response = await fetch("http://localhost:5000/api/auth/createuser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const json = await response.json();

    if (json.success) {
      localStorage.setItem("token", json.authtoken);
      navigate("/");
      props.showAlert("Account Created Successfully", "success");
    } else {
      props.showAlert("Invalid Credentials", "danger");
    }
  };

  const onChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container">
      <h2 className="my-3">Create an Account</h2>
      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label">Enter Your Name</label>
          <input type="text" className="form-control" name="name" id="name" onChange={onChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Enter Your Email</label>
          <input type="email" className="form-control" name="email" id="email" onChange={onChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" name="password" minLength={5} onChange={onChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Confirm Password</label>
          <input type="password" className="form-control"
            name="cpassword" minLength={5} onChange={onChange} required />
        </div>

        <button type="submit" className="btn btn-primary"> Sign Up </button>

      </form>
    </div>
  );
};

export default Signup;