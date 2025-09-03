import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(props) {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  let history = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`http://localhost:5000/api/auth/login`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
    });

    const json = await response.json();
    console.log(json);

    if (json.success) {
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
    <div className="d-flex justify-content-center align-items-center vh-80">
      <div className="card shadow p-4 bg-light" style={{ width: "400px", borderRadius: "16px" }}>
        <h2 className="fw-bold text-center mb-2">Welcome Back</h2>
        <p className="text-muted text-center mb-4">
          Login to continue to INote-Book
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="email"
              className="form-control rounded-pill p-3"
              placeholder="Email Address"
              id="email"
              name="email"
              autoComplete="username"
              value={credentials.email}
              onChange={onChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control rounded-pill p-3"
              placeholder="Password"
              id="password"
              name="password"
              autoComplete="current-password"
              value={credentials.password}
              onChange={onChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 rounded-pill py-2 fw-bold"
          >
            Login
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-muted">Or login with</p>
          <div>
            <i className="fab fa-google fs-4 mx-2 text-primary"></i>
            <i className="fab fa-facebook fs-4 mx-2 text-primary"></i>
            <i className="fab fa-twitter fs-4 mx-2 text-primary"></i>
          </div>
        </div>

        <p className="text-center mt-3">
          Don’t have an account?{" "}
          <a href="/signup" className="fw-bold text-decoration-none">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;
