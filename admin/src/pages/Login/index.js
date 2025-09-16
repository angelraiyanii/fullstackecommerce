import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMail } from "react-icons/hi";
import { CiLock } from "react-icons/ci";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Button from "@mui/material/Button";
import { MyContext } from "../../App";
import Logo from "../../assets/images/logo.png";
import pattern from "../../assets/images/pattern.webp";
import GoogleIcon from "../../assets/images/google.png";

const Login = () => {
  const [inputIndex, setInputIndex] = useState(null);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const context = useContext(MyContext);

  useEffect(() => {
    context.setIsHideSidebarAndHeader(true);
  }, []);

  return (
    <>
      <img src={pattern} className="loginPattern" alt="Background Pattern" />
      <section className="loginSection">
        <div className="loginBox">
          {/* Logo */}
          <div className="logo text-center">
            <img src={Logo} alt="Company Logo" />
          </div>

          {/* Login Form */}
          <div className="wrapper card border">
            <form>
              {/* Email Input */}
              <div className={`form-group position-relative ${inputIndex === 0 ? "focus" : ""}`}>
                <span className="icon">
                  <HiOutlineMail />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Your Email.."
                  onFocus={() => setInputIndex(0)}
                  onBlur={() => setInputIndex(null)}
                  autoFocus
                />
              </div>

              {/* Password Input */}
              <div className={`form-group position-relative ${inputIndex === 1 ? "focus" : ""}`}>
                <span className="icon">
                  <CiLock />
                </span>
                <input
                  type={isShowPassword ? "text" : "password"}
                  className="form-control"
                  placeholder="Enter Your Password.."
                  onFocus={() => setInputIndex(1)}
                  onBlur={() => setInputIndex(null)}
                />
                <span className="toggleShowPassword" onClick={() => setIsShowPassword(!isShowPassword)}>
                  {isShowPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {/* Sign In Button */}
              <div className="form-group">
                <Button className="btn-blue btn-big w-100">Sign In</Button>
              </div>

              {/* Forgot Password */}
              <div className="form-group text-center">
                <Link to="/forgot-password" className="link">FORGOT PASSWORD</Link>
              </div>

              {/* OR Divider */}
              <div className="or">
                <span className="line"></span>
                <span className="txt">or</span>
                <span className="line"></span>
              </div>

              {/* Google Sign-in Button */}
              <Button variant="outlined" className="w-100 btn-lg loginWithGoogle">
                <img src={GoogleIcon} alt="Google Icon" /> Sign In with Google
              </Button>
            </form>
          </div>

          {/* Sign Up Link */}
          <div className="wrapper card border footer">
            <span className="text-center">Don't have an account? <Link to="/signUp">Register</Link></span>
          </div>
        </div>
      </section>
    </>
  );
};

export default Login;
