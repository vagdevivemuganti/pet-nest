import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Signup.css";

export default function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // Redirect to home page after signup
    navigate("/");
  };

  return (
    <div className="signup-page">
      <div className="signup-wrapper">

        <div
          className="signup-image"
          style={{ backgroundImage: "url('/images/cat-dog.jpeg')" }}
        ></div>

      
        <div className="signup-form">
          <h2>Create Your Account</h2>
          <form onSubmit={handleSignup}>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Sign Up</button>
          </form>
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>

      </div>
    </div>
  );
}
