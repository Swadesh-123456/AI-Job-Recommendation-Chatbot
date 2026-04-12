const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Server Running 🚀");
});

// Chat API
app.post("/chat", (req, res) => {
    const userMessage = req.body.message.toLowerCase();

    let reply = "";

    if (userMessage.includes("python")) {
        reply = "Roles: Data Scientist / Backend Developer 👨‍💻";
    }
    else if (userMessage.includes("java")) {
        reply = "Roles: Backend Developer / Android Developer ☕";
    }
    else if (userMessage.includes("html") || userMessage.includes("css")) {
        reply = "Role: Frontend Developer 🎨";
    }
    else {
        reply = "Please tell me your skills like Python, Java, HTML 😊";
    }

    res.json({ reply });
});

// Server start
app.listen(5000, () => {
    console.log("Server running on port 5000");
});