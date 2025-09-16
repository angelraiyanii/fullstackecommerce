import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";

const ResetPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const togglePassword = () => setShowPassword(!showPassword);
  const toggleConfirmPassword = () => setShowConfirmPassword(!showConfirmPassword);

  return (
    <div className="reset-password-container">
      <div className="reset-password-card">
        <h2>Reset Password</h2>
        
        <br/>
        <br/>
        <center>
        <div className="input-group">
          <label>Current Password</label>
          &nbsp;
          &nbsp;
          &nbsp;
          <div className="password-wrapper">
            <input type={showPassword ? "text" : "password"} placeholder="Enter current password" />
            <span onClick={togglePassword}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
        </div>

        <br/>
        <br/>
        <div className="input-group">
          <label>New Password</label>
          &nbsp;
          &nbsp;
          &nbsp;
          <div className="password-wrapper">
            <input type={showConfirmPassword ? "text" : "password"} placeholder="Enter new password" />
            <span onClick={toggleConfirmPassword}>
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
        </div>
        </center>
        <br/>
        <br/>
        <button className="reset-btn">Update Password</button>
        
        <Link to="/myaccount" className="back-link">Back to My Account</Link>
      </div>
    </div>
  );
};

export default ResetPassword;
