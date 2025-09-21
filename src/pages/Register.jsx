import React from "react";


const Register = () => {
  return (
    <div className="register-container">
      <div className="register-box">
        <h1 className="logo">BMW Register</h1>
        <form>
          <div className="input-group">
            <input type="text" required />
            <label>Full Name</label>
          </div>
          <div className="input-group">
            <input type="email" required />
            <label>Email</label>
          </div>
          <div className="input-group">
            <input type="password" required />
            <label>Password</label>
          </div>
          <div className="input-group">
            <input type="password" required />
            <label>Confirm Password</label>
          </div>
          <button type="submit" className="btn">Register</button>
          <p className="login-text">
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
