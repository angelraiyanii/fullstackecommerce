import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMail } from "react-icons/hi";
import { CiLock } from "react-icons/ci";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Button from "@mui/material/Button";
import { MyContext } from "../../App";
import Logo from "../../assets/images/logo.png";
import pattern from "../../assets/images/pattern.webp";
import { CiUser } from "react-icons/ci";
import { GoShieldCheck } from "react-icons/go";
import GoogleIcon from "../../assets/images/google.png";
import { IoIosHome } from "react-icons/io";
const SignUp=()=>{
    const [inputIndex, setInputIndex] = useState(null);
    const [isShowPassword, setIsShowPassword] = useState(false);
    const[isShowConfirmPassword,setIsShowConfirmPassword]=useState(false);

    const context = useContext(MyContext);
  
    useEffect(() => {
      context.setisHideSidebarAndHeader(true);
      window.scrollTo(0,0);

    }, []);
  
    return (
      <>
        <img src={pattern} className="loginPattern" alt="Background Pattern" />
        <section className="signUpSection">
          
          <div className="row">
            <div className="col-md-8 d-flex align-items-center flex-column part1 justify-content-center">
                <h1>BEST UX/UI GROCERY  ECOMMERCE<span className="text-sky"> DASHBOARD & ADMIN PANEL</span></h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed consectetur, purus a pellentesque tristique, metus justo interdum neque, vitae tristique urna metus in velit.</p>

                <div className=" mt-4 homebutton">
                <Link to={'/dashboard'}><Button className="btn-blue btn-lg btn-big"><IoIosHome/>&nbsp;Go To Home</Button></Link>
                </div>
            </div>

  


            <div className="col-md-4">
            <div className="signUpbox">
            {/* Logo */}
            <div className="logo text-center">
              <img src={Logo} alt="Company Logo" />
              <h5 className="font-weight-bold">Register a new account</h5>
            </div>
  
            {/* Login Form */}
            <div className="wrapper card border justify-content-center">
              <form>

              <div className={`form-group position-relative ${inputIndex === 0 ? "focus" : ""}`}>
                  <span className="icon">
                    <CiUser />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Your Name.."
                    onFocus={() => setInputIndex(0)}
                    onBlur={() => setInputIndex(null)}
                    autoFocus
                  />
                </div>
                {/* Email Input */}
                <div className={`form-group position-relative ${inputIndex === 1 ? "focus" : ""}`}>
                  <span className="icon">
                    <HiOutlineMail />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Your Email.."
                    onFocus={() => setInputIndex(1)}
                    onBlur={() => setInputIndex(null)}
                  />
                </div>
  
                {/* Password Input */}
                <div className={`form-group position-relative ${inputIndex === 2 ? "focus" : ""}`}>
                  <span className="icon">
                    <CiLock />
                  </span>
                  <input
                    type={isShowPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Enter Your Password.."
                    onFocus={() => setInputIndex(2)}
                    onBlur={() => setInputIndex(null)}
                  />
                  <span className="toggleShowPassword" onClick={() => setIsShowPassword(!isShowPassword)}>
                    {isShowPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>

                <div className={`form-group position-relative ${inputIndex === 3 ? "focus" : ""}`}>
                  <span className="icon">
                    <GoShieldCheck />
                  </span>
                  <input
                    type={isShowConfirmPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Confirm Password.."
                    onFocus={() => setInputIndex(3)}
                    onBlur={() => setInputIndex(null)}
                  />
                  <span className="toggleShowPassword" onClick={() => setIsShowConfirmPassword(!isShowConfirmPassword)}>
                    {isShowConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
  
                
  
                {/* Sign In Button */}
                <div className="form-group">
                  <Button className="btn-blue btn-big w-100">Sign Up</Button>
                </div>
  




               </form>







               
  
              {/* Already have an account? */}      
              <div className="wrapper mt-3 card border footer p-3">

                <span className="text-center">Already have an account? <Link to="/login">Login</Link></span>

                </div>
    
       
</div>
</div>
</div>
</div>
          
          
          
        </section>
      </>
    );
 }



export default SignUp;