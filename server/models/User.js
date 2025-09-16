const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isVerified: { type: Boolean, default: false },
    verificationToken: { type: String },
    role: { type: String, enum: ["user", "admin"], default: "user" }, // Add role field
    profilePicture: { type: String, default: "" } // Add profile picture field
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
