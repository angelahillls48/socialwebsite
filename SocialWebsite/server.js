const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Database setup
const db = new sqlite3.Database('./database.db', (err) => {
  if (err) console.error('Database error:', err);
  else console.log('Connected to SQLite database');
});

// Initialize database tables
db.serialize(() => {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    avatar TEXT,
    bio TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`);

  // Posts table
  db.run(`CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    content TEXT NOT NULL,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);

  // Comments table
  db.run(`CREATE TABLE IF NOT EXISTS comments (
    id TEXT PRIMARY KEY,
    post_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);

  // Messages table
  db.run(`CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    sender_id TEXT NOT NULL,
    receiver_id TEXT NOT NULL,
    content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id),
    FOREIGN KEY (receiver_id) REFERENCES users(id)
  }`);

  // Information/Articles table
  db.run(`CREATE TABLE IF NOT EXISTS articles (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);

  // Likes table
  db.run(`CREATE TABLE IF NOT EXISTS likes (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    post_id TEXT,
    article_id TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (post_id) REFERENCES posts(id),
    FOREIGN KEY (article_id) REFERENCES articles(id)
  )`);
});

// ===== USER ENDPOINTS =====

// Register user
app.post('/api/users/register', (req, res) => {
  const { username, email, password } = req.body;
  const id = uuidv4();

  db.run(
    `INSERT INTO users (id, username, email, password) VALUES (?, ?, ?, ?)`,
    [id, username, email, password],
    (err) => {
      if (err) res.status(400).json({ error: 'Username or email already exists' });
      else res.status(201).json({ id, username, email, message: 'User created successfully' });
    }
  );
});

// Login user
app.post('/api/users/login', (req, res) => {
  const { email, password } = req.body;

  db.get(
    `SELECT * FROM users WHERE email = ? AND password = ?`,
    [email, password],
    (err, user) => {
      if (err || !user) res.status(401).json({ error: 'Invalid credentials' });
      else res.json({ id: user.id, username: user.username, email: user.email });
    }
  );
});

// Get user profile
app.get('/api/users/:id', (req, res) => {
  db.get(`SELECT id, username, email, avatar, bio, created_at FROM users WHERE id = ?`, [req.params.id], (err, user) => {
    if (err || !user) res.status(404).json({ error: 'User not found' });
    else res.json(user);
  });
});

// Update user profile
app.put('/api/users/:id', (req, res) => {
  const { avatar, bio } = req.body;
  db.run(
    `UPDATE users SET avatar = ?, bio = ? WHERE id = ?`,
    [avatar, bio, req.params.id],
    (err) => {
      if (err) res.status(400).json({ error: err.message });
      else res.json({ message: 'Profile updated' });
    }
  );
});

// ===== POST ENDPOINTS =====

// Create post
app.post('/api/posts', (req, res) => {
  const { user_id, content, image_url } = req.body;
  const id = uuidv4();

  db.run(
    `INSERT INTO posts (id, user_id, content, image_url) VALUES (?, ?, ?, ?)`,
    [id, user_id, content, image_url],
    (err) => {
      if (err) res.status(400).json({ error: err.message });
      else res.status(201).json({ id, user_id, content, image_url });
    }
  );
});

// Get all posts with user info
app.get('/api/posts', (req, res) => {
  db.all(
    `SELECT p.*, u.username, u.avatar FROM posts p 
     JOIN users u ON p.user_id = u.id 
     ORDER BY p.created_at DESC`,
    (err, posts) => {
      if (err) res.status(500).json({ error: err.message });
      else res.json(posts);
    }
  );
});

// Get single post
app.get('/api/posts/:id', (req, res) => {
  db.get(
    `SELECT p.*, u.username, u.avatar FROM posts p 
     JOIN users u ON p.user_id = u.id 
     WHERE p.id = ?`,
    [req.params.id],
    (err, post) => {
      if (err || !post) res.status(404).json({ error: 'Post not found' });
      else res.json(post);
    }
  );
});

// Delete post
app.delete('/api/posts/:id', (req, res) => {
  db.run(`DELETE FROM posts WHERE id = ?`, [req.params.id], (err) => {
    if (err) res.status(400).json({ error: err.message });
    else res.json({ message: 'Post deleted' });
  });
});

// ===== COMMENT ENDPOINTS =====

// Create comment
app.post('/api/comments', (req, res) => {
  const { post_id, user_id, content } = req.body;
  const id = uuidv4();

  db.run(
    `INSERT INTO comments (id, post_id, user_id, content) VALUES (?, ?, ?, ?)`,
    [id, post_id, user_id, content],
    (err) => {
      if (err) res.status(400).json({ error: err.message });
      else res.status(201).json({ id, post_id, user_id, content });
    }
  );
});

// Get comments for a post
app.get('/api/posts/:post_id/comments', (req, res) => {
  db.all(
    `SELECT c.*, u.username, u.avatar FROM comments c 
     JOIN users u ON c.user_id = u.id 
     WHERE c.post_id = ? 
     ORDER BY c.created_at DESC`,
    [req.params.post_id],
    (err, comments) => {
      if (err) res.status(500).json({ error: err.message });
      else res.json(comments);
    }
  );
});

// Delete comment
app.delete('/api/comments/:id', (req, res) => {
  db.run(`DELETE FROM comments WHERE id = ?`, [req.params.id], (err) => {
    if (err) res.status(400).json({ error: err.message });
    else res.json({ message: 'Comment deleted' });
  });
});

// ===== MESSAGE ENDPOINTS =====

// Send message
app.post('/api/messages', (req, res) => {
  const { sender_id, receiver_id, content } = req.body;
  const id = uuidv4();

  db.run(
    `INSERT INTO messages (id, sender_id, receiver_id, content) VALUES (?, ?, ?, ?)`,
    [id, sender_id, receiver_id, content],
    (err) => {
      if (err) res.status(400).json({ error: err.message });
      else res.status(201).json({ id, sender_id, receiver_id, content });
    }
  );
});

// Get messages between two users
app.get('/api/messages/:user1/:user2', (req, res) => {
  const { user1, user2 } = req.params;
  db.all(
    `SELECT * FROM messages 
     WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
     ORDER BY created_at ASC`,
    [user1, user2, user2, user1],
    (err, messages) => {
      if (err) res.status(500).json({ error: err.message });
      else res.json(messages);
    }
  );
});

// Get user conversations
app.get('/api/messages/user/:user_id', (req, res) => {
  db.all(
    `SELECT DISTINCT 
       CASE WHEN sender_id = ? THEN receiver_id ELSE sender_id END as other_user,
       MAX(created_at) as last_message_time
     FROM messages 
     WHERE sender_id = ? OR receiver_id = ?
     GROUP BY other_user
     ORDER BY last_message_time DESC`,
    [req.params.user_id, req.params.user_id, req.params.user_id],
    (err, conversations) => {
      if (err) res.status(500).json({ error: err.message });
      else res.json(conversations);
    }
  );
});

// ===== ARTICLE/INFORMATION ENDPOINTS =====

// Create article
app.post('/api/articles', (req, res) => {
  const { user_id, title, content, category, image_url } = req.body;
  const id = uuidv4();

  db.run(
    `INSERT INTO articles (id, user_id, title, content, category, image_url) VALUES (?, ?, ?, ?, ?, ?)`,
    [id, user_id, title, content, category, image_url],
    (err) => {
      if (err) res.status(400).json({ error: err.message });
      else res.status(201).json({ id, user_id, title, content, category });
    }
  );
});

// Get all articles
app.get('/api/articles', (req, res) => {
  const category = req.query.category;
  const query = category
    ? `SELECT a.*, u.username, u.avatar FROM articles a 
       JOIN users u ON a.user_id = u.id 
       WHERE a.category = ?
       ORDER BY a.created_at DESC`
    : `SELECT a.*, u.username, u.avatar FROM articles a 
       JOIN users u ON a.user_id = u.id 
       ORDER BY a.created_at DESC`;

  const params = category ? [category] : [];
  db.all(query, params, (err, articles) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(articles);
  });
});

// Get single article
app.get('/api/articles/:id', (req, res) => {
  db.get(
    `SELECT a.*, u.username, u.avatar FROM articles a 
     JOIN users u ON a.user_id = u.id 
     WHERE a.id = ?`,
    [req.params.id],
    (err, article) => {
      if (err || !article) res.status(404).json({ error: 'Article not found' });
      else res.json(article);
    }
  );
});

// ===== LIKE ENDPOINTS =====

// Like a post or article
app.post('/api/likes', (req, res) => {
  const { user_id, post_id, article_id } = req.body;
  const id = uuidv4();

  db.run(
    `INSERT INTO likes (id, user_id, post_id, article_id) VALUES (?, ?, ?, ?)`,
    [id, user_id, post_id, article_id],
    (err) => {
      if (err) res.status(400).json({ error: err.message });
      else res.status(201).json({ id, user_id, post_id, article_id });
    }
  );
});

// Get likes count
app.get('/api/likes/count/:type/:id', (req, res) => {
  const { type, id } = req.params;
  const column = type === 'post' ? 'post_id' : 'article_id';

  db.get(
    `SELECT COUNT(*) as count FROM likes WHERE ${column} = ?`,
    [id],
    (err, result) => {
      if (err) res.status(500).json({ error: err.message });
      else res.json({ count: result.count });
    }
  );
});

// Remove like
app.delete('/api/likes/:id', (req, res) => {
  db.run(`DELETE FROM likes WHERE id = ?`, [req.params.id], (err) => {
    if (err) res.status(400).json({ error: err.message });
    else res.json({ message: 'Like removed' });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
