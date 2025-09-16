import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const VerifyOTP = () => {
    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        
        try {
            const response = await fetch("http://localhost:5000/api/auth/verify-otp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, otp })
            });
            const data = await response.json();
            
            if (data.success) {
                navigate("/reset-password", { state: { email } });
            } else {
                setError(data.error || "Invalid OTP.");
            }
        } catch (err) {
            setError("Server error. Try again later.");
        }
    };

    return (
        <div className="container">
            <h2>Verify OTP</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <TextField label="Enter OTP" fullWidth value={otp} onChange={(e) => setOtp(e.target.value)} required />
                <Button type="submit" variant="contained" color="primary" className="mt-3">Verify OTP</Button>
            </form>
        </div>
    );
};

export default VerifyOTP;