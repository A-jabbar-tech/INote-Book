import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup(props) {
  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
    cpassword: "",
  });
  let history = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password, cpassword } = credentials;

    if (password !== cpassword) {
      props.showAlert("Passwords do not match!", "danger");
      return;
    }

    const response = await fetch("http://localhost:5000/api/auth/createuser", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });

    const json = await response.json();
    if (!json.error || json.success) {
      localStorage.setItem("token", json.AuthToken);
      history("/");
      props.showAlert(`${json.message}`, "success");
    } else {
      props.showAlert(`${json.error}`, "danger");
    }
  };

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div className="d-flex justify-content-center align-items-center">
      <div className="card shadow p-4" style={{ width: "400px", borderRadius: "16px" }}>
        <h2 className="fw-bold text-center mb-2">Sign Up</h2>
        <p className="text-muted text-center mb-4">
          Secure your communication with INote-Book
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              className="form-control rounded-pill p-3"
              placeholder="Full Name"
              id="name"
              name="name"
              autoComplete="name"
              onChange={onChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              className="form-control rounded-pill p-3"
              placeholder="Email Address"
              id="email"
              name="email"
              autoComplete="username"
              onChange={onChange}
              required
            />
          </div>

          <div className="mb-2">
            <input
              type="password"
              className="form-control rounded-pill p-3"
              placeholder="Password"
              id="password"
              name="password"
              autoComplete="new-password"
              minLength={8}
              onChange={onChange}
              required
            />
            <div className="form-text text-start ms-2">
              • At least 8 characters <br />
              • 1 uppercase, 1 lowercase <br />
              • 1 number & 1 symbol
            </div>
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control rounded-pill p-3"
              placeholder="Confirm Password"
              id="cpassword"
              name="cpassword"
              autoComplete="new-password"
              minLength={8}
              onChange={onChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 rounded-pill py-2 fw-bold">
            Sign Up
          </button>
        </form>
        <p className="text-center mt-3">
          Already a member?{" "}
          <a href="/login" className="fw-bold text-decoration-none">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}

export default Signup;
