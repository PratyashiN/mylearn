import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data for development
let mockNotes = [
  {
    _id: '1',
    title: 'Welcome to Learnify! 🎉',
    content: '# Welcome to Learnify!\n\nThis is a **sample note** to get you started.\n\n## Features:\n- 📝 Markdown support\n- 🔍 Search and filter\n- 🌙 Dark mode\n- 🏷️ Tag organization\n\nStart by creating your own notes!',
    tags: ['welcome', 'getting-started'],
    isPublic: true,
    user: 'user1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '2',
    title: 'Markdown Tips & Tricks',
    content: '# Markdown Cheatsheet\n\n## Headers\n# H1\n## H2\n### H3\n\n## Text Styles\n**Bold** and *Italic* and ~~Strikethrough~~\n\n## Lists\n- Item 1\n- Item 2\n  - Subitem\n\n## Code\n```javascript\nconsole.log("Hello World!");\n```',
    tags: ['markdown', 'tips', 'formatting'],
    isPublic: true,
    user: 'user1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Learnify API is running!',
    timestamp: new Date().toISOString()
  });
});

// Auth routes (mock)
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  console.log('Login attempt:', { email, password });
  
  // Mock login - accept any email/password for demo
  const user = {
    _id: 'user1',
    name: email.split('@')[0] || 'User',
    email: email,
    token: 'demo_jwt_token_' + Date.now()
  };
  
  console.log('Login successful:', user);
  res.json(user);
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  
  console.log('Registration attempt:', { name, email, password });
  
  // Mock registration
  const user = {
    _id: 'user_' + Date.now(),
    name: name,
    email: email,
    token: 'demo_jwt_token_' + Date.now()
  };
  
  console.log('Registration successful:', user);
  res.json(user);
});

app.get('/api/auth/me', (req, res) => {
  // Mock user data
  const user = {
    _id: 'user1',
    name: 'Demo User',
    email: 'demo@learnify.com'
  };
  
  res.json(user);
});

// Notes routes
app.get('/api/notes', (req, res) => {
  const { search, tag } = req.query;
  
  console.log('Fetching notes with filters:', { search, tag });
  
  let filteredNotes = [...mockNotes];
  
  if (search) {
    const searchTerm = search.toString().toLowerCase();
    filteredNotes = filteredNotes.filter(note => 
      note.title.toLowerCase().includes(searchTerm) ||
      note.content.toLowerCase().includes(searchTerm)
    );
  }
  
  if (tag) {
    filteredNotes = filteredNotes.filter(note => 
      note.tags.includes(tag.toString())
    );
  }
  
  console.log(`Returning ${filteredNotes.length} notes`);
  res.json(filteredNotes);
});

app.post('/api/notes', (req, res) => {
  const { title, content, tags, isPublic } = req.body;
  
  console.log('Creating new note:', { title, content, tags, isPublic });
  
  const newNote = {
    _id: Date.now().toString(),
    title,
    content,
    tags: tags || [],
    isPublic: isPublic || false,
    user: 'user1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  mockNotes.unshift(newNote);
  console.log('Note created successfully:', newNote);
  res.json(newNote);
});

app.put('/api/notes/:id', (req, res) => {
  const { id } = req.params;
  const { title, content, tags, isPublic } = req.body;
  
  console.log('Updating note:', { id, title, content, tags, isPublic });
  
  const noteIndex = mockNotes.findIndex(note => note._id === id);
  
  if (noteIndex === -1) {
    console.log('Note not found:', id);
    return res.status(404).json({ message: 'Note not found' });
  }
  
  mockNotes[noteIndex] = {
    ...mockNotes[noteIndex],
    title,
    content,
    tags: tags || [],
    isPublic: isPublic || false,
    updatedAt: new Date().toISOString()
  };
  
  console.log('Note updated successfully:', mockNotes[noteIndex]);
  res.json(mockNotes[noteIndex]);
});

app.delete('/api/notes/:id', (req, res) => {
  const { id } = req.params;
  
  console.log('Deleting note:', id);
  
  const noteIndex = mockNotes.findIndex(note => note._id === id);
  
  if (noteIndex === -1) {
    console.log('Note not found:', id);
    return res.status(404).json({ message: 'Note not found' });
  }
  
  mockNotes = mockNotes.filter(note => note._id !== id);
  console.log('Note deleted successfully');
  res.json({ message: 'Note deleted successfully' });
});

app.get('/api/notes/:id', (req, res) => {
  const { id } = req.params;
  
  console.log('Fetching note:', id);
  
  const note = mockNotes.find(note => note._id === id);
  
  if (!note) {
    console.log('Note not found:', id);
    return res.status(404).json({ message: 'Note not found' });
  }
  
  console.log('Note found:', note);
  res.json(note);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
  console.log(`📚 API available at http://localhost:${PORT}/api`);
  console.log(`❤️  Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔑 Mock login: Use any email/password`);
});