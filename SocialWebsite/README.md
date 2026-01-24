# SocialHub - Complete Social Media Website

A full-featured social platform for texting, posting, commenting, and information sharing.

## Features

✨ **User Management**
- User registration and login
- Profile customization (avatar, bio)
- User profiles with post history

📱 **Social Features**
- Create and share posts with images
- Like and comment on posts
- Real-time feed with all user posts
- Delete own posts

💬 **Messaging**
- Direct messaging between users
- Conversation history
- Real-time chat interface

📰 **Articles & Information**
- Publish detailed articles
- Categorize information (Technology, Science, Health, etc.)
- Browse articles by category
- Rich content sharing

❤️ **Engagement**
- Like posts and articles
- Comment on posts
- Real-time interactions

## Tech Stack

**Backend:**
- Node.js with Express.js
- SQLite3 database
- RESTful API

**Frontend:**
- HTML5
- CSS3 (Modern responsive design)
- Vanilla JavaScript
- No external dependencies

## Installation

1. **Create project folder** (already done at `C:\Users\USER\OneDrive\Desktop\SocialWebsite`)

2. **Install dependencies:**
```bash
npm install
```

3. **Start the server:**
```bash
npm start
```

4. **Open in browser:**
Navigate to `http://localhost:3000`

## Project Structure

```
SocialWebsite/
├── server.js              # Express backend server
├── package.json           # Dependencies
├── database.db           # SQLite database (auto-created)
└── public/
    ├── index.html        # Main HTML file
    ├── styles.css        # CSS styling
    └── app.js            # Frontend JavaScript
```

## API Endpoints

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

### Posts
- `POST /api/posts` - Create post
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get single post
- `DELETE /api/posts/:id` - Delete post

### Comments
- `POST /api/comments` - Create comment
- `GET /api/posts/:post_id/comments` - Get post comments
- `DELETE /api/comments/:id` - Delete comment

### Messages
- `POST /api/messages` - Send message
- `GET /api/messages/:user1/:user2` - Get conversation
- `GET /api/messages/user/:user_id` - Get user conversations

### Articles
- `POST /api/articles` - Create article
- `GET /api/articles` - Get all articles
- `GET /api/articles?category=X` - Get articles by category
- `GET /api/articles/:id` - Get single article

### Likes
- `POST /api/likes` - Like post/article
- `GET /api/likes/count/:type/:id` - Get likes count
- `DELETE /api/likes/:id` - Remove like

## Usage

1. **Register** - Create new account with username, email, and password
2. **Login** - Sign in with your credentials
3. **Post** - Click the post composer to share thoughts with images
4. **Comment** - Click "Comments" on any post to add your thoughts
5. **Message** - Go to Messages section to chat with other users
6. **Articles** - Publish and read information articles by category
7. **Profile** - View and edit your profile information

## Features in Detail

### Posts & Comments
- Share text and images
- Real-time feed
- Comment on posts
- Delete your own content

### Direct Messaging
- One-on-one messaging
- Conversation history
- See all your conversations

### Information Sharing
- Publish articles with categories
- Rich text content
- Featured images
- Author information

### Profile Management
- Custom avatar
- Bio/About section
- View all your posts
- Edit profile information

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Notes
- Database is stored locally in SQLite
- No authentication tokens needed (simple demo)
- Images use URLs
- Perfect for small to medium communities

## Future Enhancements
- User authentication with JWT
- Image upload functionality
- Real-time notifications
- User follow system
- Search functionality
- Hashtag support
- User verification
- Admin dashboard

---

Created as a complete social networking platform with modern UI and full functionality!
