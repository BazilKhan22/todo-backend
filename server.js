require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/User');

const app = express();

// CORS Configuration (Updated)
app.use(cors({
  origin: [
    'https://todo-app-bazil.netlify.app', // Your live frontend
    'http://localhost:3000' // For local development
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());

// MongoDB Connection (Keep existing)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fullstackDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000
})
.then(() => console.log('✔ MongoDB Connected to DB:', mongoose.connection.name))
.catch(err => console.error('✘ MongoDB Connection Error:', err));

// Routes (Keep existing)
app.get('/', (req, res) => {
  res.send('Welcome to Todo App Backend');
});

app.get('/api/todos', async (req, res) => {
  try {
    const todos = await User.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

app.post('/api/todos', async (req, res) => {
  try {
    if (!req.body.text || typeof req.body.text !== 'string') {
      return res.status(400).json({ error: 'Valid todo text is required' });
    }

    const text = req.body.text.trim();
    if (text.length < 3) {
      return res.status(400).json({ error: 'Todo must be at least 3 characters' });
    }

    const newTodo = new User({ text });
    const savedTodo = await newTodo.save();
    res.status(201).json(savedTodo);
  } catch (err) {
    console.error('Save error:', err);
    res.status(400).json({ 
      error: err.message,
      details: err.errors?.text?.properties 
    });
  }
});

// Error handling (Keep existing)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start server (Keep existing)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\nServer running on port ${PORT}`);
  console.log(`Access URLs:
  - Backend API: http://localhost:${PORT}
  - Frontend:    https://todo-app-bazil.netlify.app
  - MongoDB:     ${mongoose.connection.host}/fullstackDB\n`);
});