const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Rectify API is running"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB connected successfully!");
        app.get("/health", (req, res) => {
            res.json({
                message: "mongodb is connected"
            });
        });
    })
    .catch((err) => {
        console.error("❌ MongoDB connection failed:");
        console.error(err.message);
    });