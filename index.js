const express = require("express");
const app = express();

app.use(express.json());

// Default GET request
app.get("/", (req, res) => {
  res.send("Server is running fine!");
});

// POST request for chatbot
app.post("/chat", (req, res) => {
  const userMessage = req.body.message;  // Message sent from frontend
  let reply = "I don't understand";

  // Simple example: if user says "Hi"
  if (userMessage.toLowerCase() === "hi") {
    reply = "Hello!";
  }

  res.json({ reply });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

