import React from "react";
import "../Register.css";

function RegisterUser() {
  return (
    <div className="register-wrapper">
      <div className="register-card">
        <h2>User Registration</h2>
        <p>Create your Pet Care account</p>

        <form>
          <div className="form-group">
            <label>Name</label>
            <input type="text" />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input type="tel" />
          </div>

          <div className="form-group">
            <label>Gender</label>
            <div className="gender-group">
              <label><input type="radio" name="gender" /> Male</label>
              <label><input type="radio" name="gender" /> Female</label>
            </div>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" />
          </div>

          <div className="form-group">
            <label>Age</label>
            <input type="number" />
          </div>

          <button className="submit-btn">Register</button>
        </form>
      </div>
    </div>
  );
}

export default RegisterUser;
