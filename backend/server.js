const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Data storage
let users = [
  {
    _id: '1',
    name: 'Demo User',
    email: 'demo@learnify.com',
    password: 'password',
    createdAt: new Date().toISOString()
  }
];

let userNotes = {
  '1': [
    {
      _id: '1',
      title: 'Welcome to Learnify! 🎉',
      content: '# Welcome to Learnify!\n\nThis is your personal learning space. Start creating notes!',
      tags: ['welcome', 'getting-started'],
      user: '1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]
};

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// Auth Routes
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  
  // Check if user exists
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }
  
  // Create new user
  const newUser = {
    _id: (users.length + 1).toString(),
    name,
    email,
    password,
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  userNotes[newUser._id] = []; // Empty notes for new user
  
  res.json({
    _id: newUser._id,
    name: newUser.name,
    email: newUser.email,
    token: `token_${newUser._id}`
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: `token_${user._id}`
  });
});

app.get('/api/auth/me', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = token?.replace('token_', '');
  
  const user = users.find(u => u._id === userId);
  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  
  res.json({
    _id: user._id,
    name: user.name,
    email: user.email
  });
});

// Notes Routes
app.get('/api/notes', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = token?.replace('token_', '');
  
  if (!userId || !userNotes[userId]) {
    return res.json([]);
  }
  
  res.json(userNotes[userId] || []);
});

app.post('/api/notes', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = token?.replace('token_', '');
  
  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  
  const { title, content, tags } = req.body;
  const newNote = {
    _id: Date.now().toString(),
    title,
    content,
    tags: tags || [],
    user: userId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  if (!userNotes[userId]) {
    userNotes[userId] = [];
  }
  
  userNotes[userId].unshift(newNote);
  res.json(newNote);
});

app.put('/api/notes/:id', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = token?.replace('token_', '');
  const noteId = req.params.id;
  
  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  
  const userNotesList = userNotes[userId] || [];
  const noteIndex = userNotesList.findIndex(note => note._id === noteId);
  
  if (noteIndex === -1) {
    return res.status(404).json({ message: 'Note not found' });
  }
  
  const { title, content, tags } = req.body;
  userNotesList[noteIndex] = {
    ...userNotesList[noteIndex],
    title,
    content,
    tags: tags || [],
    updatedAt: new Date().toISOString()
  };
  
  res.json(userNotesList[noteIndex]);
});

app.delete('/api/notes/:id', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = token?.replace('token_', '');
  const noteId = req.params.id;
  
  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  
  const userNotesList = userNotes[userId] || [];
  const noteIndex = userNotesList.findIndex(note => note._id === noteId);
  
  if (noteIndex === -1) {
    return res.status(404).json({ message: 'Note not found' });
  }
  
  userNotes[userId] = userNotesList.filter(note => note._id !== noteId);
  res.json({ message: 'Note deleted successfully' });
});

app.get('/api/notes/:id', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = token?.replace('token_', '');
  const noteId = req.params.id;
  
  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  
  const userNotesList = userNotes[userId] || [];
  const note = userNotesList.find(note => note._id === noteId);
  
  if (!note) {
    return res.status(404).json({ message: 'Note not found' });
  }
  
  res.json(note);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
  console.log(`📚 API: http://localhost:${PORT}/api`);
  console.log(`❤️  Health: http://localhost:${PORT}/api/health`);
  console.log(`🔑 Demo: demo@learnify.com / password`);
});