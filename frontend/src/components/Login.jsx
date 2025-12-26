import React from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate()
  return (
    <div className="login-wrapper">
      <div className="login-card">
        
        {/* Left section */}
        <div className="login-brand">
          <h1>PetCare+</h1>
          <p>
            Caring for pets, <br />
            connecting owners, doctors & shops.
          </p>
        </div>

        {/* Right section */}
        <div className="login-form">
          <h2>Welcome Back</h2>
          <p className="subtitle">Login to continue</p>

          <form>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="you@example.com" />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="••••••••" />
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

          <p className="footer-text">
            Secure Pet Care Platform
          </p>
          <h5 style={{color:"rgba(0,0,0,0.5)"}}>Register as:</h5>
          <div className="register-actions">
  <button className="register-btn shop" onClick={()=>navigate("/register/shop")}>Shop</button>
  <button className="register-btn user" onClick={()=>navigate("/register/user")}> User</button>
  <button className="register-btn seller" onClick={()=>navigate("/register/seller")}>Seller</button>
</div>
        </div>
      </div>
    </div>
  );
}

export default Login;
