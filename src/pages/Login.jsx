import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Redirect to home page after login
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-wrapper">

       
        <div
          className="login-image"
          style={{ backgroundImage: "url('/images/pet_login_screen.png')" }}
        ></div>

     
        <div className="login-form">
          <h2>Login to PetNest</h2>
          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Login</button>
          </form>
          <p>
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>

      </div>
    </div>
  );
}
