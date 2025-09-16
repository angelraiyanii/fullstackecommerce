import { useContext, useEffect, useState } from "react";
import { MyContext } from "../../App";
import { useNavigate, Link, useLocation } from "react-router-dom";
import Logo from '../../assets/images/logo.png';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import GoogleImg from "../../assets/images/logog.jpg";
import api from '../../utils/axiosConfig';

const SignIn = () => {
    const context = useContext(MyContext);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Get return URL from query params if available
    const queryParams = new URLSearchParams(location.search);
    const returnTo = queryParams.get('return_to') || '/';
    
    useEffect(() => {
        // Hide header and footer on this page
        if (context?.setisHeaderFooterShow) {
            context.setisHeaderFooterShow(false);
        }
    }, [context]);
    
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({ email: "", password: "", general: "" });
    const [loading, setLoading] = useState(false);
    
    const validateField = (name, value) => {
        let error = "";
        if (name === "email") {
            if (!value) error = "Email is required.";
            else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) {
                error = "Invalid email format.";
            }
        } else if (name === "password") {
            if (!value) error = "Password is required.";
            else if (value.length < 6) error = "Password must be at least 6 characters.";
        }
        return error;
    };
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: validateField(name, value), general: "" }));
    };
    
    // This function ensures the token is properly stored
    const secureStoreToken = (token, userData) => {
        // Clear any existing tokens first
        localStorage.clear();
        sessionStorage.clear();
        
        try {
            // Store in multiple places for redundancy
            localStorage.setItem("userToken", token);
            sessionStorage.setItem("userToken", token);
            
            // Also set as a cookie with path=/
            document.cookie = `userToken=${token}; path=/; max-age=86400`;
            
            // Set global variable for immediate use
            window.userAuthToken = token;
            
            // Store user info
            if (userData) {
                localStorage.setItem("userInfo", JSON.stringify(userData));
                sessionStorage.setItem("userInfo", JSON.stringify(userData));
            }
            
            // Verify storage
            const localToken = localStorage.getItem("userToken");
            const sessionToken = sessionStorage.getItem("userToken");
            
            console.log("Token storage verification:");
            console.log("- localStorage:", localToken ? "SUCCESS" : "FAILED");
            console.log("- sessionStorage:", sessionToken ? "SUCCESS" : "FAILED");
            console.log("- cookie set:", document.cookie.includes("userToken") ? "SUCCESS" : "FAILED");
            console.log("- global variable:", window.userAuthToken ? "SUCCESS" : "FAILED");
            
            return (localToken || sessionToken) ? true : false;
        } catch (error) {
            console.error("Error storing token:", error);
            return false;
        }
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validate all fields
        let formErrors = {
            email: validateField("email", formData.email),
            password: validateField("password", formData.password),
            general: ""
        };
        
        // Check if any errors exist
        if (formErrors.email || formErrors.password) {
            setErrors(formErrors);
            return;
        }
        
        setLoading(true);
        console.log("Starting login process...");
        
        try {
            // Login to get token
            const loginResponse = await api.post("/auth/login", formData);
            console.log("Login response received:", loginResponse.data);
            
            const loginData = loginResponse.data;
            
            if (loginData.success && loginData.token) {
                console.log("Login successful, token received", loginData.token);
                
                // Store token securely
                const tokenStored = secureStoreToken(loginData.token, loginData.user);
                
                if (!tokenStored) {
                    console.error("Failed to store token!");
                    setErrors(prev => ({ ...prev, general: "Authentication error. Please try again." }));
                    setLoading(false);
                    return;
                }
                
                // Now redirect with a delay to ensure storage completes
                setTimeout(() => {
                    // Final check before navigation
                    const finalCheck = localStorage.getItem("userToken") || 
                                      sessionStorage.getItem("userToken") ||
                                      document.cookie.includes("userToken");
                    
                    console.log("Final token check before redirect:", finalCheck ? "TOKEN PRESENT" : "NO TOKEN");
                    
                    if (loginData.user?.role === "admin") {
                        window.location.href = "http://localhost:3002/";
                    } else {
                        // Navigate to the return URL or default to account page
                        window.location.href = "http://localhost:3001/";

                    }
                }, 500);
            } else {
                setErrors(prev => ({ ...prev, general: "Login failed. Please check your credentials." }));
                setLoading(false);
            }
        } catch (error) {
            console.error("Login Error:", error);
            setErrors(prev => ({ 
                ...prev, 
                general: error.response?.data?.message || "Login failed. Please try again."
            }));
            setLoading(false);
        }
    };
    
    return (
        <section className="section signInPage">
            <div className="container">
                <div className="box card p-3 shadow border-0">
                    <div className="text-center">
                        <img src={Logo} alt="logo" />
                    </div>
                    <form className="mt-3" onSubmit={handleSubmit}>
                        <h2 className="mb-3">Sign In</h2>
                        {errors.general && <div style={{ color: 'red', marginBottom: '15px' }}>{errors.general}</div>}
                        <TextField
                            label="Email"
                            variant="standard"
                            type="email"
                            name="email"
                            className="w-100"
                            value={formData.email}
                            onChange={handleChange}
                            error={!!errors.email}
                            helperText={errors.email}
                        />
                        <br /><br />
                        <TextField
                            label="Password"
                            variant="standard"
                            type="password"
                            name="password"
                            className="w-100"
                            value={formData.password}
                            onChange={handleChange}
                            error={!!errors.password}
                            helperText={errors.password}
                        />
                        <br />
                        <a href="/forgotpassword">Forgot Password?</a>
                        <div className="d-flex align-items-center mt-3 mb-3 gap-3">
                            <Button className="btn-blue btn-lg col" type="submit" disabled={loading}>
                                {loading ? "Signing In..." : "Sign In"}
                            </Button>
                            <Link to="/">
                                <Button
                                    className="btn-lg btn-big"
                                    variant="outlined"
                                    onClick={() => context?.setisHeaderFooterShow?.(true)}
                                >
                                    Cancel
                                </Button>
                            </Link>
                        </div>
                        <p>Not Registered? <Link to="/signUp">Sign Up</Link></p>
                        <h6 className="mt-4 text-center">Or continue with social account</h6>
                        <Button className="loginWithGoogle mt-4" variant="outlined">
                            <img src={GoogleImg} alt="google" style={{ width: '30px', height: '30px', marginRight: '10px' }} />
                            Sign In with Google
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default SignIn;