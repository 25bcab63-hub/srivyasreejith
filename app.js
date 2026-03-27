require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Import model (ONLY THIS)
const Contact = require("./models/Contact");

// Route
app.post("/contact", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        console.log("New Message:");
        console.log(name, email, message);

        const newMessage = new Contact({
            name,
            email,
            message
        });

        await newMessage.save();

        res.json({ success: true, message: "Message saved!" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false });
    }
});

// Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});