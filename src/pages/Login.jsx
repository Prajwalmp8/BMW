import React from "react";


const Login = () => {
  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="logo">BMW Login</h1>
        <form>
          <div className="input-group">
            <input type="email" required />
            <label>Email</label>
          </div>
          <div className="input-group">
            <input type="password" required />
            <label>Password</label>
          </div>
          <button type="submit" className="btn">Login</button>
          <p className="signup-text">
            Don’t have an account? <a href="/register">Sign Up</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;

