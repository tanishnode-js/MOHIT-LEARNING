const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();

// 🔹 Storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

// 🔹 Multer instance
const upload = multer({ storage });

// 🔹 Route
app.post("/upload", upload.single("file"), (req, res) => {
    console.log(req.file); // file info
    res.send("File uploaded successfully");
});

// 🔹 Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});