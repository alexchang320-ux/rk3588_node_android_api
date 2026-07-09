const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello from RK3588 Node.js server!");
});

app.get("/api/status", (req, res) => {
    res.json({
        board: "RK3588",
        status: "running",
        topic: "GitHub Android JavaScript",
        time: new Date().toISOString()
    });
});

app.get("/api/message", (req, res) => {
    res.json({
        message: "Android app can read this message from RK3588"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
});
