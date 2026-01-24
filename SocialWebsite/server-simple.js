const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;

// In-memory storage
let users = [];
let posts = [];
let messages = [];

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const query = parsedUrl.query;

    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // Serve HTML file
    if (pathname === '/' || pathname === '/index.html') {
        fs.readFile(path.join(__dirname, 'public', 'school.html'), 'utf8', (err, data) => {
            if (err) {
                res.writeHead(404);
                res.end('File not found');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
        return;
    }

    // API Routes
    if (pathname.startsWith('/api/')) {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const requestData = body ? JSON.parse(body) : {};

            // AUTH - Register
            if (pathname === '/api/auth/register' && req.method === 'POST') {
                const { name, email, password, role } = requestData;
                if (users.find(u => u.email === email)) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Email exists' }));
                } else {
                    const user = {
                        id: Date.now() + Math.random(),
                        name, email, password, role,
                        avatar: 'https://via.placeholder.com/70',
                        bio: 'Hello!'
                    };
                    users.push(user);
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(user));
                }
            }

            // AUTH - Login
            else if (pathname === '/api/auth/login' && req.method === 'POST') {
                const { email, password } = requestData;
                const user = users.find(u => u.email === email && u.password === password);
                if (!user) {
                    res.writeHead(401, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Invalid credentials' }));
                } else {
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(user));
                }
            }

            // POSTS - Create
            else if (pathname === '/api/posts' && req.method === 'POST') {
                const { userId, text, cat } = requestData;
                const post = {
                    id: Date.now() + Math.random(),
                    userId, text, cat,
                    time: new Date().toLocaleDateString(),
                    announce: false
                };
                posts.push(post);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(post));
            }

            // POSTS - Get All
            else if (pathname === '/api/posts' && req.method === 'GET') {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(posts));
            }

            // POSTS - Delete
            else if (pathname.startsWith('/api/posts/') && req.method === 'DELETE') {
                const id = parseFloat(pathname.split('/')[3]);
                posts = posts.filter(p => p.id !== id);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true }));
            }

            // ANNOUNCEMENTS - Create
            else if (pathname === '/api/announcements' && req.method === 'POST') {
                const { userId, title, text, priority } = requestData;
                const post = {
                    id: Date.now() + Math.random(),
                    userId,
                    text: `<strong>${title}</strong><br><br>${text}`,
                    cat: priority,
                    time: new Date().toLocaleDateString(),
                    announce: true
                };
                posts.push(post);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(post));
            }

            // MESSAGES - Send
            else if (pathname === '/api/messages' && req.method === 'POST') {
                const { from, to, text } = requestData;
                const message = {
                    id: Date.now(),
                    from, to, text,
                    time: new Date().toLocaleTimeString()
                };
                messages.push(message);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(message));
            }

            // MESSAGES - Get
            else if (pathname === '/api/messages' && req.method === 'GET') {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(messages));
            }

            // USERS - Get All
            else if (pathname === '/api/users' && req.method === 'GET') {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(users));
            }

            // USERS - Update
            else if (pathname.startsWith('/api/users/') && req.method === 'PUT') {
                const id = parseFloat(pathname.split('/')[3]);
                const { bio, avatar } = requestData;
                const user = users.find(u => u.id === id);
                if (user) {
                    user.bio = bio;
                    user.avatar = avatar;
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(user));
                } else {
                    res.writeHead(404);
                    res.end('User not found');
                }
            }

            else {
                res.writeHead(404);
                res.end('Not found');
            }
        });
    } else {
        res.writeHead(404);
        res.end('Not found');
    }
});

server.listen(PORT, () => {
    console.log(`🎓 SchoolHub Server running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop');
});
