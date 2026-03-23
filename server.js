require("dotenv").config(); // This loads your .env secrets instantly!
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

//app.use(cors()); // This tells the browser: "Accept requests from any frontend!"
app.use(
  cors({
    origin: process.env.FRONTEND_URL, // This tells it to look at your Render setting!
    credentials: true,
  }),
);

app.use(express.json()); // Tells the waiter how to read JSON data from the frontend
app.use("/api/auth", require("./routes/auth")); // Plugs in our new registration system
app.use("/api/content", require("./routes/content"));

// --- THE VAULT CONNECTION ---
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB Vault successfully!");
  })
  .catch((error) => {
    console.error("❌ MongoDB connection failed:", error);
  });
// ----------------------------

app.get("/", (req, res) => {
  res.send("Welcome to the Netflix Clone API! The waiter is ready.");
});

// We now grab the port from the .env file instead of hardcoding it
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is awake and listening on port ${PORT}`);
});
