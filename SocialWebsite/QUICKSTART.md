# 🚀 QUICK START GUIDE

## ⚡ INSTANT START (No installation needed!)

### Option 1: Standalone Version (Recommended for quick testing)
1. **Open File Explorer** and navigate to:
   ```
   C:\Users\USER\OneDrive\Desktop\SocialWebsite\public
   ```

2. **Double-click**: `index-standalone.html`
   - This opens the website directly in your browser
   - All data is saved locally in your browser
   - No server needed!

3. **Create Account**:
   - Click "Register"
   - Enter Username, Email, Password
   - Click "Register"

4. **Start Using**:
   - 📝 Create posts with images
   - 💬 Comment on posts
   - 📧 Send direct messages
   - 📚 Publish articles
   - 👤 Customize your profile

---

## 💻 FULL SERVER VERSION (With Node.js)

### Step 1: Install Node.js
1. Download from: https://nodejs.org/ (Download LTS version)
2. Run installer and follow prompts
3. Restart your computer

### Step 2: Install Dependencies
```bash
cd C:\Users\USER\OneDrive\Desktop\SocialWebsite
npm install
```

### Step 3: Start the Server
```bash
npm start
```

### Step 4: Open in Browser
- Go to: `http://localhost:3000`
- Use just like the standalone version!

---

## 🎯 FEATURES AVAILABLE

✅ **User Accounts**
- Register & Login
- Custom profile with bio & avatar
- Profile editing

✅ **Posts & Comments**  
- Create posts with text and images
- Comment on any post
- Delete your own posts/comments
- Like functionality

✅ **Direct Messaging**
- Send messages to other users
- View conversation history
- Real-time chat interface

✅ **Articles & Information**
- Publish articles with categories
- Browse by topic (Technology, Science, Health, etc.)
- Author information

✅ **Modern Interface**
- Clean, professional design
- Responsive layout
- Real-time updates
- Trending topics sidebar

---

## 📱 TEST ACCOUNTS

Since it's standalone, you need to create accounts:

1. **Create Account 1**
   - Username: `alice`
   - Email: `alice@example.com`
   - Password: `123456`

2. **Create Account 2**
   - Username: `bob`
   - Email: `bob@example.com`
   - Password: `123456`

3. **Test Features**
   - Login as Alice, create a post
   - Switch to Bob, comment on Alice's post
   - Send messages between accounts
   - Publish articles

---

## 🛠️ TROUBLESHOOTING

### Website won't load?
- Make sure you're using a modern browser (Chrome, Firefox, Edge)
- Check the file path is correct
- Try clearing browser cache (Ctrl+Shift+Delete)

### Can't create account?
- Make sure email and username are unique
- Check that password is entered
- Use valid email format

### Messages not appearing?
- Both users must be created
- Refresh the page if needed
- Check that recipient username is correct

### Images not showing?
- Make sure image URL is valid
- Use images from: unsplash.com, pixabay.com, or imgur.com
- Check internet connection

---

## 📂 FILE STRUCTURE

```
SocialWebsite/
├── public/
│   ├── index-standalone.html  ← Click to open!
│   ├── app-standalone.js
│   ├── index.html (needs server)
│   ├── app.js (needs server)
│   └── styles.css
├── server.js (needs Node.js)
├── package.json
└── README.md
```

---

## 🎨 CUSTOMIZATION

### Change Website Name
Edit `index-standalone.html` line 6:
```html
<title>YourName - Connect, Share & Chat</title>
```

And line 17:
```html
<h1 class="logo">YourName</h1>
```

### Change Colors
Edit `public/styles.css`:
```css
:root {
  --primary-color: #007bff;  ← Change this color
  ...
}
```

---

## 💾 DATA STORAGE

- **Standalone**: Data saved in browser's LocalStorage
- **Server Version**: Data saved in SQLite database
- Data persists when you close and reopen the browser
- To clear data: Right-click → Inspect → Application → Clear Storage

---

## ✨ READY TO GO!

**Just double-click `index-standalone.html` and start using the website now!**

No installation. No waiting. No complications.

Enjoy! 🎉
