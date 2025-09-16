require('dotenv').config();
const cors = require('cors');
const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const multer = require('multer');
const { connectDB } = require('./db');
const cloudinary = require('cloudinary').v2;
const User = require('./models/User');
const bcrypt = require('bcrypt');
const contactRoutes = require("./routes/contactRoutes");
const nodemailer = require("nodemailer");
const crypto = require("crypto");
const jwt = require('jsonwebtoken');
const path = require("path"); // ✅ Make sure this is imported
// Configure Cloudinary
if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    console.error("❌ Cloudinary environment variables are missing!");
    process.exit(1);
}
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Body parsers - Apply before routes
app.use(bodyParser.json());
app.use(express.json());

// CORS Configuration - FIXED VERSION
// Remove the duplicate cors configurations and use this single configuration
app.use(cors({
  origin: '*', // Allow all origins - change to your specific frontend URL in production
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(cors({
    origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'],
    credentials: true
}));

// Database Connection
connectDB().then(() => {
    console.log("✅ Database Connected Successfully!");
}).catch(err => {
    console.error("❌ Database Connection Failed:", err);
    process.exit(1);
});

// Routes

const categoryRoutes = require('./routes/categories');
const productRoutes = require('./routes/products');
const bannerRoutes = require("./routes/bannerRoutes");
app.use("/api/contact", contactRoutes);
app.use('/api/products', productRoutes);
app.use('/uploads', express.static('uploads'));
app.use("/api", categoryRoutes);
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);
app.use("/api/banners", bannerRoutes);
// Import cart routes
const cartRoutes = require('./routes/cartRoutes');

// Use cart routes
app.use('/api/cart', cartRoutes);
app.get("/api/products", async (req, res) => {
    try {
      const products = await Product.find();
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
});

app.get('/api/products/:id', async (req, res) => {
    try {
        console.log("📌 Fetching product with ID:", req.params.id);
        
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        console.error("❌ Error fetching product:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

app.get("/api/categories", async (req, res) => {
    try {
        const categories = await Category.find();
        res.json(categories);
    } catch (error) {
        console.error("Error fetching categories:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
});
 
app.get("/api/products/category/:category", async (req, res) => {
    try {
        const category = req.params.category;
        const products = await Product.find({ category: { $regex: new RegExp(`^${category}$`, "i") } });

        if (!products.length) {
            return res.json({ success: true, message: "No products available in this category", products: [] });
        }

        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
});

app.get("/api/auth/verify/:token", async (req, res) => {
    try {
        const token = req.params.token;

        // Decode and verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find the user by email
        const user = await User.findOne({ email: decoded.email });

        if (!user) {
            return res.status(400).send("Invalid token or user not found");
        }

        // Update user verification status
        user.isVerified = true;
        await user.save();

        res.send("Email verified successfully! You can now login.");
    } catch (error) {
        res.status(400).send("Invalid or expired token.");
    }
});
  
app.post("/api/auth/login", async (req, res) => {
    try {
        console.log("📌 Login Request Body:", req.body);
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, error: "All fields are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: false, error: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, error: "Invalid credentials" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.json({ success: true, user: { email: user.email }, token });
    } catch (error) {
        console.error("❌ Server Error:", error);
        res.status(500).json({ success: false, error: "Server error" });
    }
});


  

console.log("JWT_SECRET:", process.env.JWT_SECRET);
console.log("DB_URI:", process.env.DB_URI);

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

app.post("/api/auth/forgot-password", async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: "Email is required." });
    }

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: "User not found." });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");
        user.resetToken = resetToken;
        user.resetTokenExpiry = Date.now() + 3600000; // 1 hour expiry
        await user.save();

        const resetLink = `http://localhost:3000/reset-password/${resetToken}`;
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Reset Your Password",
            text: `Click this link to reset your password: ${resetLink}`
        };

        await transporter.sendMail(mailOptions);
        res.json({ message: "Password reset link sent to your email." });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Something went wrong. Please try again." });
    }
});

app.post("/api/auth/reset-password", async (req, res) => {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
        return res.status(400).json({ error: "All fields are required." });
    }

    try {
        const user = await User.findOne({
            resetToken: token,
            resetTokenExpiry: { $gt: Date.now() } 
        });

        if (!user) {
            return res.status(400).json({ error: "Invalid or expired password reset link." });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.resetToken = null;
        user.resetTokenExpiry = null;
        await user.save();

        res.json({ message: "Password reset successful!" });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Something went wrong. Please try again." });
    }
});

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/"); // Ensure 'uploads' folder exists
    },
    filename: function (req, file, cb) {
        cb(null, file.fieldname + "-" + Date.now() + path.extname(file.originalname));
    }
});
  
  const upload = multer({ storage });
  
  // API Route to Add User
  app.post("/api/auth/users", upload.single("profilePicture"), async (req, res) => {
    try {
      const { name, phone, email, role } = req.body;
      const profilePicture = req.file ? `/uploads/${req.file.filename}` : null;
  
      const newUser = new User({ name, phone, email, role, profilePicture });
      await newUser.save();
      
      res.status(201).json({ message: "User added successfully", id: newUser._id });
    } catch (error) {
      res.status(500).json({ error: "Failed to add user" });
    }
  });
  
  // API Route to Get All Users
  app.get("/api/auth/users", async (req, res) => {
    try {
      const users = await User.find();
      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });


  
  app.post('/api/reply', (req, res) => {
    const { email, message } = req.body;
  
    const mailOptions = {
      from: 'drashtivekariya3@gmail.com',
      to: email,
      subject: 'Reply to your message',
      text: message,
    };
  
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        return res.status(500).send(error.toString());
      }
      res.status(200).send('Email sent: ' + info.response);
    });
  });

 
// Error handler middleware
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
      message: err.message,
      stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
  });

// Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});