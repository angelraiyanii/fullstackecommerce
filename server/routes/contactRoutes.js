const express = require("express");
const Contact = require("../models/Contact");

const router = express.Router();

// Route to submit contact form
router.post("/submit", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const newContact = new Contact({ name, email, message });
    await newContact.save();

    res.status(201).json({ success: true, message: "Message saved successfully" });
  } catch (error) {
    console.error("Error saving message:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});
// Route to fetch all contact messages (for admin panel)
router.get("/messages", async (req, res) => {
  console.log("Fetching contact messages...");
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    console.log("Messages found:", messages);
    res.status(200).json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ success: false, message: "Failed to fetch messages" });
  }
});


// Route to delete a contact message by ID
router.delete("/messages/:id", async (req, res) => {
  try {
    const contactId = req.params.id;
    const deletedContact = await Contact.findByIdAndDelete(contactId);
    
    if (!deletedContact) {
      return res.status(404).json({ success: false, message: "Contact not found" });
    }
    
    res.status(200).json({ success: true, message: "Contact deleted successfully" });
  } catch (error) {
    console.error("Error deleting contact:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
