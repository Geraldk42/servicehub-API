require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
// Import Routes
const healthRoutes = require('./routes/healthRoutes');
const authRoutes = require('./routes/authRoutes');
const skillRoutes = require('./routes/skillRoutes');
const app = express();

// Connect DB
connectDB();

// Middleware
app.use(express.json());
app.use(cors());

//  implement the said Routes
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/skills', skillRoutes);

// Base Route
app.get('/', (req, res) => {
  res.send('ServiceHub API Running');
});

// Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
