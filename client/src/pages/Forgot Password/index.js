import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        
        try {
            const response = await fetch("http://localhost:5000/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email })
            });
            const data = await response.json();
            
            if (data.success) {
                navigate("/verify-otp", { state: { email } });
            } else {
                setError(data.error || "Failed to send OTP.");
            }
        } catch (err) {
            setError("Server error. Try again later.");
        }
    };
    
    return (
        <div className="container">
            <h2>Forgot Password</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <TextField label="Email" fullWidth value={email} onChange={(e) => setEmail(e.target.value)} required />
                <Button type="submit" variant="contained" color="primary" className="mt-3">Send OTP</Button>
            </form>
        </div>
    );
};

export default ForgotPassword;
