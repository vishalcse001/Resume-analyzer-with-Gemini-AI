const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { pool } = require('./db');

const app = express();

// Middleware
const allowedOrigins = [
  'http://localhost:5173',
  'https://resume-analyzer-with-gemini-ai.vercel.app',
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));
app.use(express.json());
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/resume', require('./routes/resumeRoutes'));

// PostgreSQL (Supabase) connect
pool.query('SELECT 1')
  .then(() => console.log('PostgreSQL (Supabase) connected'))
  .catch((err) => console.log('PostgreSQL error:', err));

// Test route
app.get('/', (req, res) => {
  res.send('Server is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});