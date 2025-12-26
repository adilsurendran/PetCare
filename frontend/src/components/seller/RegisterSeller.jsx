import React from "react";
import "../Register.css";

function RegisterSeller() {
  return (
    <div className="register-wrapper">
      <div className="register-card">
        <h2>Seller Registration</h2>
        <p>Join as a verified seller</p>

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

          <button className="submit-btn">Register Seller</button>
        </form>
      </div>
    </div>
  );
}

export default RegisterSeller;
