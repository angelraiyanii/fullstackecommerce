const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const upload = require("../middleware/upload"); // Import Multer
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
const authMiddleware = require("../middleware/authMiddleware");
const path = require("path");
const fs = require("fs");

dotenv.config();
const router = express.Router();

router.post("/register", upload.single("profilePicture"), async (req, res) => {
    try {
        const { name, phone, email, password, role } = req.body;
        
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Profile picture is required" });
        }

        const profilePicture = req.file.path;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "Email already in use" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            phone,
            email,
            password: hashedPassword,
            role: role || "user",
            profilePicture,
            isVerified: false
        });

        await newUser.save();
  
        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
            expiresIn: "24h",
        });

        // Send verification email (existing code)
        const verificationLink = `${process.env.BASE_URL}/api/auth/verify-email?token=${token}`;
        
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Verify Your Email",
            html: `
                <h2>Hello ${name},</h2>
                <p>Thank you for registering. Please verify your email by clicking the link below:</p>
                <a href="${verificationLink}" style="background-color:#4CAF50;color:white;padding:10px 20px;text-decoration:none;border-radius:5px;">Verify Email</a>
                <p>This link will expire in 24 hours.</p>
                <p>Best Regards,</p>
                <p>Your Team</p>
            `
        };

        transporter.sendMail(mailOptions, (err, info) => {
            if (err) {
                console.error("Error sending email:", err);
                return res.status(201).json({ 
                    success: true, 
                    message: "User registered successfully, but verification email could not be sent",
                    token
                });
            }
            
            res.status(201).json({ 
                success: true, 
                message: "User registered successfully! Verification email sent.",
                token
            });
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

router.get("/users", async (req, res) => {
    try {
        const users = await User.find().select("-password"); // Exclude passwords
        if (!users.length) {
            return res.status(404).json({ error: "No users found" });
        }
        res.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "Server error" });
    }
});

router.post('/login', async (req, res) => {
    try {
      const { email, password } = req.body;
  
      if (!email || !password) {
        return res.status(400).json({ success: false, message: "Email and password are required" });
      }
  
      // Find the user
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
      }
  
      // Compare passwords using bcrypt
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
      }
  
      // Generate JWT token
      const token = jwt.sign(
        { id: user._id }, 
        process.env.JWT_SECRET, 
        { expiresIn: '24h' }
      );
  
      // Return success with token and user data
      res.status(200).json({ 
        success: true, 
        message: "Login successful", 
        token,
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } catch (err) {
      console.error("Login error:", err);
      res.status(500).json({ success: false, message: "Server error" });
    }
});

const otpStorage = {};

// Nodemailer setup
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "drashtivekariya3@gmail.com",
        pass: "fifj qufg cyso ssth",
    },
});

// Generate OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// Forgot Password - Send OTP
router.post("/forgot-password", async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ success: false, error: "User not found." });

    const otp = generateOTP();
    otpStorage[email] = otp;
    console.log("Generated OTP:", otp); // Debugging, remove in production

    const mailOptions = {
        from: "your-email@gmail.com",
        to: email,
        subject: "Password Reset OTP",
        text: `Your OTP for password reset is: ${otp}`,
    };

    transporter.sendMail(mailOptions, (err, info) => {
        if (err) return res.status(500).json({ success: false, error: "Failed to send OTP." });
        res.json({ success: true, message: "OTP sent to email." });
    });
});

// Verify OTP
router.post("/verify-otp", (req, res) => {
    const { email, otp } = req.body;
    if (otpStorage[email] && otpStorage[email] === otp) {
        delete otpStorage[email];
        res.json({ success: true, message: "OTP verified." });
    } else {
        res.status(400).json({ success: false, error: "Invalid or expired OTP." });
    }
});

// Reset Password
router.post("/reset-password", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ success: false, error: "User not found." });

    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    await user.save();

    res.json({ success: true, message: "Password reset successful." });
});

router.get("/user", authMiddleware, async (req, res) => {
    try {
        // Log the userId to help with debugging
        console.log("Looking up user with ID:", req.userId);
        
        const user = await User.findById(req.userId).select("-password");
        
        if (!user) {
            console.log("User not found with ID:", req.userId);
            return res.status(404).json({ error: "User not found" });
        }
        
        console.log("User found:", user);
        // Return user data in a consistent format
        res.json({ 
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                profilePicture: user.profilePicture,
                isVerified: user.isVerified
            } 
        });
    } catch (error) {
        console.error("Error fetching user:", error);
        res.status(500).json({ error: "Server error" });
    }
});

router.get("/profile", authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

router.put('/users/:id', [authMiddleware, upload.single('profilePicture')], async (req, res) => {
    try {
      // Validate the user ID
      if (!req.params.id || req.params.id === "undefined") {
        return res.status(400).json({ message: 'Invalid user ID provided' });
      }
      
      console.log("Update request for user ID:", req.params.id);
      console.log("Authenticated user ID:", req.userId);
      
      // Check if user exists
      const user = await User.findById(req.params.id);
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      // Check if user is updating their own profile - convert both to strings for safe comparison
      if (String(req.userId) !== String(user._id)) {
        return res.status(401).json({ message: 'Not authorized to update this profile' });
      }
      
      // Update user fields
      const { name, email, phone } = req.body;
      
      // Check if email is being changed and make sure it's not already taken
      if (email && email !== user.email) {
        const existingUser = await User.findOne({ email });
        if (existingUser && String(existingUser._id) !== String(user._id)) {
          return res.status(400).json({ message: 'Email is already in use' });
        }
      }
      
      // Update user fields if provided
      if (name) user.name = name;
      if (email) user.email = email;
      if (phone !== undefined) user.phone = phone;
      
      // Handle profile picture update
      if (req.file) {
        // Delete old profile picture if exists
        if (user.profilePicture && !user.profilePicture.startsWith('http')) {
          try {
            const oldFilePath = path.join(__dirname, '..', user.profilePicture);
            if (fs.existsSync(oldFilePath)) {
              fs.unlinkSync(oldFilePath);
            }
          } catch (err) {
            console.error('Error deleting old profile picture:', err);
          }
        }
        
        // Update with new file path
        user.profilePicture = req.file.path;
      }
      
      // Save updated user
      await user.save();
      
      // Generate a new token with the same structure as your auth middleware expects
      const token = jwt.sign(
        { id: user._id }, // Make sure this matches how your auth middleware extracts the ID
        process.env.JWT_SECRET || 'default_jwt_secret',
        { expiresIn: '7d' }
      );
      
      // Return updated user (without password) and new token
      const userResponse = {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        profilePicture: user.profilePicture,
        role: user.role
      };
      
      res.json({
        message: 'Profile updated successfully',
        user: userResponse,
        token
      });
      
    } catch (err) {
      console.error('Error updating user:', err);
      res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Add this route to handle email verification
router.get("/verify-email", async (req, res) => {
  try {
      const { token } = req.query;
      
      if (!token) {
          return res.status(400).send("Verification token is missing");
      }
      
      // Verify the token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Find and update the user
      const user = await User.findById(decoded.id);
      if (!user) {
          return res.status(404).send("User not found");
      }
      
      // Mark user as verified
      user.isVerified = true;
      await user.save();
      
      // Redirect to login page or show success message
      res.redirect(`${process.env.FRONTEND_URL}/signIn?verified=true`);
      
  } catch (error) {
      console.error("Verification error:", error);
      res.status(400).send("Invalid or expired verification token");
  }
});

// Change Password Route
router.post('/change-password', authMiddleware, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    // Validate inputs
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    
    // Find user by ID from auth middleware
    const user = await User.findById(req.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Check if current password is correct
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    
    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }
    
    // Validate new password requirements
    if (newPassword.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters long' });
    }
    
    const hasNumber = /\d/.test(newPassword);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(newPassword);
    
    if (!hasNumber || !hasSpecialChar) {
      return res.status(400).json({ 
        message: 'Password must contain at least one number and one special character' 
      });
    }
    
    // Generate salt
    const salt = await bcrypt.genSalt(10);
    
    // Hash the new password
    user.password = await bcrypt.hash(newPassword, salt);
    
    // Save the user with updated password
    await user.save();
    
    res.json({ success: true, message: 'Password changed successfully' });
    
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;