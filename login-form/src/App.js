import React, { useState } from 'react';
import './App.css';

function App() {
  // Is state se pata chalega Login dikhana hai ya Signup
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="container">
      <div className="form-box">
        <div className="button-box">
          <button 
            className={isLogin ? "toggle-btn active" : "toggle-btn"} 
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button 
            className={!isLogin ? "toggle-btn active" : "toggle-btn"} 
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>
        </div>

        <form className="input-group">
          <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>
          
          {!isLogin && (
            <input type="text" placeholder="Full Name" required />
          )}
          
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />
          
          {isLogin && <a href="#" className="forgot-pw">Forgot password?</a>}
          
          <button type="submit" className="submit-btn">
            {isLogin ? "Login" : "Sign Up"}
          </button>
          
          <p className="switch-text">
            {isLogin ? "Not a member?" : "Already have an account?"} 
            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? " Signup now" : " Login now"}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default App;
