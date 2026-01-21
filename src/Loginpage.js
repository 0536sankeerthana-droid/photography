import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import here
import "./Loginpage.css";

const Loginpage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const navigate = useNavigate(); // ✅ Initialize the navigate function

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;

    if (!email.includes("@")) {
      setEmailError("Please enter a valid email.");
      valid = false;
    } else {
      setEmailError("");
    }

    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters.");
      valid = false;
    } else {
      setPasswordError("");
    }

    if (valid) {
      console.log("Logging in with:", { email, password });
      navigate("/"); // ✅ Redirects to homepage after login
    }
  };

  return (
    <section id="login" className="login-container">
    <div className="Login-container">
      <form id="loginForm" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
          <span className="error">{emailError}</span>
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input 
            type="password" 
            id="password" 
            name="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <span className="error">{passwordError}</span>
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
    </section>
  );
};

export default Loginpage;
