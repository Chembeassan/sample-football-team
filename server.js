const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(helmet());
app.use(cors());

// Basic route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Football Team Management System API',
    version: '1.0.0',
    endpoints: {
      players: '/api/players',
      teams: '/api/teams', 
      matches: '/api/matches',
      tournaments: '/api/tournaments'
    }
  });
});

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/football-management';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api-docs`);
});