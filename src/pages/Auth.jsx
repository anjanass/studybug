import React, { useState } from "react";
import "../styles/Auth.css";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate(); // ✅ INSIDE component

  // handle sign in
  const handleSignIn = (e) => {
    e.preventDefault();
    // later: add authentication logic
    navigate("/dashboard");
  };

  // handle sign up
  const handleSignUp = (e) => {
    e.preventDefault();
    // later: add signup logic
    navigate("/dashboard");
  };

  return (
    <div className={`container ${isSignUp ? "right-panel-active" : ""}`}>

      {/* SIGN UP */}
      <div className="form-container sign-up-container">
        <form onSubmit={handleSignUp}>
          <h1>Create Account</h1>
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Sign Up</button>
        </form>
      </div>

      {/* SIGN IN */}
      <div className="form-container sign-in-container">
        <form onSubmit={handleSignIn}>
          <h1>Sign In</h1>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Sign In</button>
        </form>
      </div>

      {/* OVERLAY */}
      <div className="overlay-container">
        <div className="overlay">

          <div className="overlay-panel overlay-left">
            <h1>Welcome Back!</h1>
            <p>Enter your details to access StudyBug</p>
            <button className="ghost" onClick={() => setIsSignUp(false)}>
              Sign In
            </button>
          </div>

          <div className="overlay-panel overlay-right">
            <h1>Hello, Student!</h1>
            <p>Start your productivity journey with StudyBug</p>
            <button className="ghost" onClick={() => setIsSignUp(true)}>
              Sign Up
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Auth;
