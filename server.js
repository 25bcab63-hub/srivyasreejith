const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Atlas Connection (FIXED)
mongoose.connect("mongodb+srv://srivya:srivya63@cluster0.pxuck4a.mongodb.net/portfolioDB?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log("MongoDB Error ❌", err));

// Schema
const contactSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String
});

const Contact = mongoose.model("Contact", contactSchema);

// Route
app.post("/contact", async (req, res) => {
    try {
        const newContact = new Contact(req.body);
        await newContact.save();

        res.json({ message: "Message saved successfully ✅" });
    } catch (error) {
        res.status(500).json({ message: "Error saving message ❌" });
    }
});

// Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});