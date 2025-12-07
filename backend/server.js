/*
// backend/server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../.env') });

// Import routes
const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');
const registrationRoutes = require('./routes/registrationRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');



// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../frontend")));


// Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/feedback', feedbackRoutes);

 
// Default route
app.get('/', (req, res) => {
  res.send('🎉 EventHub Backend is Running Successfully!');
});

// Error handling
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));


*/


// ==========================================
// ✅ EventHub Server – Express 5 & Node 22 FIXED
// ==========================================

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const path = require("path");

// Load environment variables
dotenv.config({ path: path.join(__dirname, "../.env") });

// Import routes
const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const registrationRoutes = require("./routes/registrationRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");

// Initialize app
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend
const frontendPath = path.join(__dirname, "../frontend");
app.use(express.static(frontendPath));

// ======================
// ✅ Frontend Routes (Fix for Express 5)
// ======================
app.get(/^\/$/, (req, res) => {
  // Default root → login page
  res.sendFile(path.join(frontendPath, "login.html"));
});

// Serve any .html file directly (example: /user.html, /admin.html)
app.get(/^\/.*\.html$/, (req, res, next) => {
  res.sendFile(path.join(frontendPath, req.path), (err) => {
    if (err) next();
  });
});

// Serve routes without .html (example: /user → user.html)
app.get(/^(.*)$/, (req, res, next) => {
  const filePath = path.join(frontendPath, `${req.path}.html`);
  res.sendFile(filePath, (err) => {
    if (err) next();
  });
});

// ======================
// ✅ API Routes
// ======================
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/feedback", feedbackRoutes);

// ======================
// ✅ 404 Fallback
// ======================
app.use((req, res) => {
  res.status(404).sendFile(path.join(frontendPath, "404.html"));
});

// ======================
// ✅ Error Handling
// ======================
app.use((err, req, res, next) => {
  console.error("❌ Internal Server Error:", err.message);
  res.status(500).json({ message: "Internal Server Error", error: err.message });
});

// ======================
// ✅ Start Server
// ======================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 EventHub running at: http://localhost:${PORT}`);
});
