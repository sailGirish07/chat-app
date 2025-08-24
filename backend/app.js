const express = require('express');
const connectDB = require('./config/db');
const Chat = require('./models/chat');
const User = require('./models/user');
const cors = require('cors');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();

// Connect to DB
connectDB();

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));


const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ error: "No token provided" });
  const token = authHeader.split(" ")[1]; // "Bearer <token>"
  if (!token) return res.status(401).json({ error: "Invalid token" });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: "Token not valid" });
    req.user = decoded; // { id, email, iat, exp }
    next();
  });
};


// all chats
app.get('/chats', authMiddleware, async (req, res) => {
  try {
    const allChats = await Chat.find().sort({ createdAt: -1 });
    res.json(allChats);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch chats" });
  }
});

// single chat
app.get('/chats/:id', authMiddleware, async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.id);
    if (!chat) return res.status(404).json({ error: "Chat not found" });
    res.json(chat);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch chat" });
  }
});

// create
app.post('/chats', authMiddleware, async (req, res) => {
  try {
    const { from, to, msg } = req.body;
    const newChat = new Chat({ from, to, msg });
    await newChat.save();
    res.json({ message: "New chat created successfully", newChat });
  } catch (err) {
    res.status(500).json({ error: "Failed to create chat" });
  }
});

// update
app.put('/chats/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { from, to, msg } = req.body;
    const updatedChat = await Chat.findByIdAndUpdate(id, { from, to, msg }, { new: true });
    res.json({ message: "Chat updated successfully", updatedChat });
  } catch (err) {
    res.status(500).json({ error: "Failed to update chat" });
  }
});

// delete
app.delete('/chats/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const deletedChat = await Chat.findByIdAndDelete(id);
    res.json({ message: "Chat deleted successfully", deletedChat });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete chat" });
  }
});



// Signup 
app.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already registered" });

    // DO NOT manually hash here; pre-save hook does it:
    const user = new User({ name, email, password });
    await user.save();

    res.json({
      message: "Signup successful. Please login to continue.",
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Signup failed" });
  }
});

// Login 
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid email or password" });

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
});

//Forgot Password
app.post('/forgot-password', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check email
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    // 2. Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Update user
    user.password = hashedPassword;
    await user.save();

    res.json({ message: "Password updated successfully. Please login with new password." });
  } catch (err) {
    console.error("Forgot Password error:", err);
    res.status(500).json({ error: "Failed to reset password" });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
