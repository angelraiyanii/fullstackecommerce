import { useContext, useEffect, useState } from "react";
import { MyContext } from "../../App";
import Logo from '../../assets/images/logo.png';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { Link } from "react-router-dom";
import GoogleImg from "../../assets/images/logog.jpg";

const SignUp = () => {
    const context = useContext(MyContext);

    useEffect(() => {
       
    }, []);

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState({
        name: "",
        phone: "",
        email: "",
        password: "",
    });

    const validateField = (name, value) => {
        let error = "";
        if (name === "name") {
            if (!value) {
                error = "Name is required.";
            } else if (value.length < 3) {
                error = "Name must be at least 3 characters long.";
            } else if (!/^[a-zA-Z ]+$/.test(value)) {
                error = "Name must contain only letters.";
            }
        } else if (name === "phone") {
            if (!value) {
                error = "Phone number is required.";
            } else if (!/^\d{10}$/.test(value)) {
                error = "Phone number must be 10 digits.";
            }
        } else if (name === "email") {
            if (!value) {
                error = "Email is required.";
            } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) {
                error = "Invalid email format.";
            }
        } else if (name === "password") {
            if (!value) {
                error = "Password is required.";
            } else if (value.length < 6) {
                error = "Password must be at least 6 characters long.";
            }
        }
        return error;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        // Validate the field in real-time
        setErrors({ ...errors, [name]: validateField(name, value) });
    };

    const handleFileChange = (e) => {
        setFormData({ ...formData, profilePicture: e.target.files[0] });
    };
    

    const handleSubmit = async (e) => {
        e.preventDefault();
        let formErrors = {};
        
        // Validate each field
        Object.keys(formData).forEach((field) => {
            const error = validateField(field, formData[field]);
            if (error) formErrors[field] = error;
        });
    
        if (!formData.profilePicture) {
            formErrors.profilePicture = "Profile picture is required.";
        }
    
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }
    
        try {
            const data = new FormData();
            data.append("name", formData.name);
            data.append("phone", formData.phone);
            data.append("email", formData.email);
            data.append("password", formData.password);
            data.append("profilePicture", formData.profilePicture);  // Append the file
    
            const response = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                body: data, // Send FormData, not JSON
            });
    
            const result = await response.json();
            if (!response.ok) {
                alert(result.error);
            } else {
                alert("Sign Up successful! Check your email to verify your account.");
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };
    
    

    return (
        <section className="section signInPage signUpPage">
            <div className="shape-bottom">
                <svg fill="#fff" viewBox="0 0 1921 819.8">
                    <path d="M1921,413.1v406.7H0V0.5h0.4l228.1,598.3c30,74.4,80.8,130.6,152.5,168.6c107.6,57,212.1,40.7,245.7,34.4 c22.4-4.2,54.9-13.1,97.5-26.6L1921,400.5V413.1z"></path>
                </svg>
            </div>
            <div className="container">
                <div className="box card p-3 shadow border-0">
                    <div className="text-center">
                        <img src={Logo} alt="logo" />
                    </div>

                    <form className="mt-2" onSubmit={handleSubmit}>
                        <h2 className="mb-3">Sign Up</h2>

                        <div className="row">
                            {/* Name Field */}
                            <div className="col-md-6">
                                <div className="form-group">
                                    <TextField
                                        label="Name"
                                        type="text"
                                        name="name"
                                        variant="standard"
                                        className="w-100"
                                        value={formData.name}
                                        onChange={handleChange}
                                        error={!!errors.name}
                                        helperText={errors.name}
                                    />
                                </div>
                            </div>

                            {/* Phone Field */}
                            <div className="col-md-6">
                                <div className="form-group">
                                    <TextField
                                        label="Phone No"
                                        type="text"
                                        name="phone"
                                        variant="standard"
                                        className="w-100"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        error={!!errors.phone}
                                        helperText={errors.phone}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Email Field */}
                        <div className="form-group">
                            <TextField
                                label="Email"
                                type="email"
                                name="email"
                                variant="standard"
                                className="w-100"
                                value={formData.email}
                                onChange={handleChange}
                                error={!!errors.email}
                                helperText={errors.email}
                            />
                        </div>

                        {/* Password Field */}
                        <div className="form-group">
                            <TextField
                                label="Password"
                                type="password"
                                name="password"
                                variant="standard"
                                className="w-100"
                                value={formData.password}
                                onChange={handleChange}
                                error={!!errors.password}
                                helperText={errors.password}
                            />
                        </div>

                        <div className="form-group">
    <label>Profile Picture</label>
    <input
    type="file"
    name="profilePicture"
    className="form-control"
    accept="image/*"
    onChange={handleFileChange}
/>

</div>


                        <div className="d-flex align-items-center mt-3 mb-3">
                            <div className="row w-100">
                                <div className="col-md-6">
                                    <Button className="btn-blue btn-lg w-100 btn-big" type="submit">
                                        Sign Up
                                    </Button>
                                </div>

                                <div className="col-md-6 pr-0">
                                    <Link to="/signIn" className="d-block w-100">
                                        <Button
                                            className="btn-lg btn-big w-100"
                                            variant="outlined"
                                            onClick={() => context.setisHeaderFooterShow(true)}
                                        >
                                            Cancel
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <p className="txt">
                            Already Registered? <Link to="/signIn" className="border-effect">Sign In</Link>
                        </p>

                        <h6 className="mt-4 text-center font-weight-bold">Or continue with social account</h6>

                        <Button className="loginWithGoogle mt-4" variant="outlined">
                            <img src={GoogleImg} alt="googleimage" style={{ width: '30px', height: '30px' }} />
                            Sign Up with Google
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default SignUp;
