// Global state
let currentUser = null;
let currentConversation = null;

const API_URL = 'http://localhost:3000/api';

// ===== AUTHENTICATION =====

async function toggleAuth() {
    const registerFields = document.getElementById('registerFields');
    const authTitle = document.getElementById('authTitle');
    const authBtn = document.getElementById('authBtn');
    const toggleAuth = document.getElementById('toggleAuth');

    registerFields.style.display = registerFields.style.display === 'none' ? 'flex' : 'none';
    authTitle.textContent = registerFields.style.display === 'none' ? 'Login to SocialHub' : 'Create Your Account';
    authBtn.textContent = registerFields.style.display === 'none' ? 'Login' : 'Register';
    toggleAuth.innerHTML = registerFields.style.display === 'none'
        ? "Don't have an account? <a href='#' onclick='toggleAuth()'>Register</a>"
        : 'Already have an account? <a href="#" onclick="toggleAuth()">Login</a>';
}

async function handleAuth(e) {
    e.preventDefault();
    const email = document.getElementById('authEmail').value;
    const password = document.getElementById('authPassword').value;
    const registerFields = document.getElementById('registerFields');

    try {
        if (registerFields.style.display !== 'none') {
            // Register
            const username = document.getElementById('registerUsername').value;
            const registerEmail = document.getElementById('registerEmail').value;
            const response = await fetch(`${API_URL}/users/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email: registerEmail, password })
            });
            const data = await response.json();
            if (response.ok) {
                currentUser = data;
                showMainContent();
            } else {
                alert(data.error);
            }
        } else {
            // Login
            const response = await fetch(`${API_URL}/users/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();
            if (response.ok) {
                currentUser = data;
                showMainContent();
            } else {
                alert(data.error);
            }
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

function showMainContent() {
    document.getElementById('authSection').style.display = 'none';
    document.getElementById('mainContent').style.display = 'grid';
    document.getElementById('homeSection').style.display = 'block';
    document.getElementById('navMenu').style.display = 'flex';
    updateUserCard();
    loadPosts();
}

function logout() {
    currentUser = null;
    document.getElementById('authSection').style.display = 'flex';
    document.getElementById('mainContent').style.display = 'none';
    document.getElementById('authForm').reset();
    document.getElementById('registerFields').style.display = 'none';
    document.getElementById('authTitle').textContent = 'Login to SocialHub';
    document.getElementById('authBtn').textContent = 'Login';
}

// ===== USER PROFILE =====

function updateUserCard() {
    if (!currentUser) return;

    fetch(`${API_URL}/users/${currentUser.id}`)
        .then((res) => res.json())
        .then((user) => {
            document.getElementById('sidebarUsername').textContent = user.username;
            document.getElementById('sidebarBio').textContent = user.bio || 'No bio yet';
            document.getElementById('profileUsername').textContent = user.username;
            document.getElementById('profileEmail').textContent = user.email;
            document.getElementById('profileBio').textContent = user.bio || 'No bio yet';
            document.getElementById('profileAvatar').src = user.avatar || 'https://via.placeholder.com/150';
            document.getElementById('userCard').querySelector('.user-avatar').src = user.avatar || 'https://via.placeholder.com/80';
            document.getElementById('composerAvatar').src = user.avatar || 'https://via.placeholder.com/40';
        })
        .catch((err) => console.error('Error loading user:', err));
}

function showProfile() {
    document.getElementById('homeSection').style.display = 'none';
    document.getElementById('messagesSection').style.display = 'none';
    document.getElementById('articlesSection').style.display = 'none';
    document.getElementById('profileSection').style.display = 'block';
    document.getElementById('editProfileForm').style.display = 'none';

    if (currentUser) {
        fetch(`${API_URL}/users/${currentUser.id}`)
            .then((res) => res.json())
            .then((user) => {
                document.getElementById('editAvatar').value = user.avatar || '';
                document.getElementById('editBio').value = user.bio || '';
            });

        loadUserPosts();
    }
}

function showEditProfile() {
    document.getElementById('editProfileForm').style.display = 'block';
}

function closeEditProfile() {
    document.getElementById('editProfileForm').style.display = 'none';
}

function updateProfile() {
    if (!currentUser) return;

    const avatar = document.getElementById('editAvatar').value;
    const bio = document.getElementById('editBio').value;

    fetch(`${API_URL}/users/${currentUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ avatar, bio })
    })
        .then((res) => res.json())
        .then(() => {
            alert('Profile updated!');
            closeEditProfile();
            updateUserCard();
            showProfile();
        })
        .catch((err) => alert('Error: ' + err.message));
}

// ===== HOME & POSTS =====

function focusPostInput() {
    document.getElementById('composerExpanded').style.display = 'block';
    document.getElementById('postContent').focus();
}

function cancelPost() {
    document.getElementById('composerExpanded').style.display = 'none';
    document.getElementById('postContent').value = '';
    document.getElementById('postImageUrl').value = '';
    document.getElementById('postInput').value = '';
}

function createPost() {
    const content = document.getElementById('postContent').value.trim();
    const image_url = document.getElementById('postImageUrl').value.trim();

    if (!content) {
        alert('Please write something!');
        return;
    }

    if (!currentUser) {
        alert('Please login first');
        return;
    }

    fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: currentUser.id, content, image_url })
    })
        .then((res) => res.json())
        .then(() => {
            cancelPost();
            loadPosts();
        })
        .catch((err) => alert('Error: ' + err.message));
}

function loadPosts() {
    fetch(`${API_URL}/posts`)
        .then((res) => res.json())
        .then((posts) => {
            const container = document.getElementById('postsContainer');
            container.innerHTML = '';

            posts.forEach((post) => {
                const postEl = document.createElement('div');
                postEl.className = 'post';
                postEl.innerHTML = `
          <div class="post-header">
            <div class="post-author">
              <img src="${post.avatar || 'https://via.placeholder.com/45'}" alt="Avatar" class="post-avatar">
              <div class="post-author-info">
                <h4>${post.username}</h4>
                <p class="post-time">${new Date(post.created_at).toLocaleDateString()}</p>
              </div>
            </div>
            ${post.user_id === currentUser?.id ? `<span class="post-options" onclick="deletePost('${post.id}')">⋮</span>` : ''}
          </div>
          <div class="post-content">${post.content}</div>
          ${post.image_url ? `<img src="${post.image_url}" alt="Post image" class="post-image">` : ''}
          <div class="post-actions">
            <div class="post-action" onclick="toggleComments('${post.id}')">💬 Comments</div>
            <div class="post-action" onclick="likePost('${post.id}')">❤️ Like</div>
            <div class="post-action">👁️ View</div>
          </div>
          <div id="comments-${post.id}" class="comments-section" style="display: none;">
            <div class="comment-form">
              <input type="text" placeholder="Write a comment..." id="comment-input-${post.id}" class="comment-input">
              <button onclick="submitComment('${post.id}')">Post</button>
            </div>
            <div id="comments-list-${post.id}" class="comments-list"></div>
          </div>
        `;
                container.appendChild(postEl);
            });
        })
        .catch((err) => console.error('Error loading posts:', err));
}

function deletePost(postId) {
    if (confirm('Delete this post?')) {
        fetch(`${API_URL}/posts/${postId}`, { method: 'DELETE' })
            .then((res) => res.json())
            .then(() => loadPosts())
            .catch((err) => alert('Error: ' + err.message));
    }
}

function toggleComments(postId) {
    const commentsSection = document.getElementById(`comments-${postId}`);
    if (commentsSection.style.display === 'none') {
        commentsSection.style.display = 'block';
        loadComments(postId);
    } else {
        commentsSection.style.display = 'none';
    }
}

function loadComments(postId) {
    fetch(`${API_URL}/posts/${postId}/comments`)
        .then((res) => res.json())
        .then((comments) => {
            const commentsList = document.getElementById(`comments-list-${postId}`);
            commentsList.innerHTML = '';

            comments.forEach((comment) => {
                const commentEl = document.createElement('div');
                commentEl.className = 'comment';
                commentEl.innerHTML = `
          <div class="comment-author">${comment.username}</div>
          <div class="comment-text">${comment.content}</div>
          <div class="comment-time">${new Date(comment.created_at).toLocaleDateString()}</div>
          ${comment.user_id === currentUser?.id ? `<button onclick="deleteComment('${comment.id}', '${postId}')" style="font-size:11px; margin-top:5px;">Delete</button>` : ''}
        `;
                commentsList.appendChild(commentEl);
            });
        })
        .catch((err) => console.error('Error loading comments:', err));
}

function submitComment(postId) {
    const input = document.getElementById(`comment-input-${postId}`);
    const content = input.value.trim();

    if (!content) {
        alert('Please write a comment');
        return;
    }

    if (!currentUser) {
        alert('Please login first');
        return;
    }

    fetch(`${API_URL}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ post_id: postId, user_id: currentUser.id, content })
    })
        .then((res) => res.json())
        .then(() => {
            input.value = '';
            loadComments(postId);
        })
        .catch((err) => alert('Error: ' + err.message));
}

function deleteComment(commentId, postId) {
    if (confirm('Delete this comment?')) {
        fetch(`${API_URL}/comments/${commentId}`, { method: 'DELETE' })
            .then((res) => res.json())
            .then(() => loadComments(postId))
            .catch((err) => alert('Error: ' + err.message));
    }
}

function likePost(postId) {
    if (!currentUser) {
        alert('Please login first');
        return;
    }
    // Like functionality can be expanded
    alert('You liked this post!');
}

function loadUserPosts() {
    fetch(`${API_URL}/posts`)
        .then((res) => res.json())
        .then((posts) => {
            const userPosts = posts.filter((p) => p.user_id === currentUser?.id);
            const container = document.getElementById('myPostsContainer');
            container.innerHTML = '';

            userPosts.forEach((post) => {
                const postEl = document.createElement('div');
                postEl.className = 'post';
                postEl.innerHTML = `
          <div class="post-header">
            <div class="post-author">
              <img src="${post.avatar || 'https://via.placeholder.com/45'}" alt="Avatar" class="post-avatar">
              <div class="post-author-info">
                <h4>${post.username}</h4>
                <p class="post-time">${new Date(post.created_at).toLocaleDateString()}</p>
              </div>
            </div>
            <span class="post-options" onclick="deletePost('${post.id}')">⋮</span>
          </div>
          <div class="post-content">${post.content}</div>
          ${post.image_url ? `<img src="${post.image_url}" alt="Post image" class="post-image">` : ''}
        `;
                container.appendChild(postEl);
            });
        })
        .catch((err) => console.error('Error loading posts:', err));
}

function showHome() {
    document.getElementById('homeSection').style.display = 'block';
    document.getElementById('messagesSection').style.display = 'none';
    document.getElementById('articlesSection').style.display = 'none';
    document.getElementById('profileSection').style.display = 'none';
    loadPosts();
}

// ===== MESSAGES =====

function showMessages() {
    document.getElementById('homeSection').style.display = 'none';
    document.getElementById('messagesSection').style.display = 'block';
    document.getElementById('articlesSection').style.display = 'none';
    document.getElementById('profileSection').style.display = 'none';
    loadConversations();
}

function loadConversations() {
    if (!currentUser) return;

    fetch(`${API_URL}/messages/user/${currentUser.id}`)
        .then((res) => res.json())
        .then((conversations) => {
            const container = document.getElementById('conversationsList');
            container.innerHTML = '';

            conversations.forEach((conv) => {
                const convEl = document.createElement('div');
                convEl.className = 'conversation-item';
                convEl.innerHTML = `
          <div class="conversation-name">User ${conv.other_user.substring(0, 8)}</div>
          <div class="conversation-preview">Click to open chat</div>
        `;
                convEl.onclick = () => openConversation(conv.other_user);
                container.appendChild(convEl);
            });
        })
        .catch((err) => console.error('Error loading conversations:', err));
}

function openConversation(otherUserId) {
    currentConversation = otherUserId;
    document.getElementById('chatHeader').innerHTML = `<h3>Chat with User</h3>`;
    document.getElementById('messageInputArea').style.display = 'flex';

    loadMessages();
}

function loadMessages() {
    if (!currentUser || !currentConversation) return;

    fetch(`${API_URL}/messages/${currentUser.id}/${currentConversation}`)
        .then((res) => res.json())
        .then((messages) => {
            const display = document.getElementById('messagesDisplay');
            display.innerHTML = '';

            messages.forEach((msg) => {
                const msgEl = document.createElement('div');
                msgEl.className = `message ${msg.sender_id === currentUser.id ? 'sent' : 'received'}`;
                msgEl.innerHTML = `<div class="message-bubble">${msg.content}</div>`;
                display.appendChild(msgEl);
            });

            display.scrollTop = display.scrollHeight;
        })
        .catch((err) => console.error('Error loading messages:', err));
}

function sendMessage() {
    const input = document.getElementById('messageInput');
    const content = input.value.trim();

    if (!content || !currentUser || !currentConversation) return;

    fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            sender_id: currentUser.id,
            receiver_id: currentConversation,
            content
        })
    })
        .then((res) => res.json())
        .then(() => {
            input.value = '';
            loadMessages();
        })
        .catch((err) => alert('Error: ' + err.message));
}

// ===== ARTICLES =====

function showArticles() {
    document.getElementById('homeSection').style.display = 'none';
    document.getElementById('messagesSection').style.display = 'none';
    document.getElementById('articlesSection').style.display = 'block';
    document.getElementById('profileSection').style.display = 'none';
    loadArticles();
}

function showArticleForm() {
    document.getElementById('articleFormContainer').style.display = 'block';
}

function closeArticleForm() {
    document.getElementById('articleFormContainer').style.display = 'none';
    document.getElementById('articleForm')?.reset();
}

function createArticle(e) {
    e.preventDefault();

    if (!currentUser) {
        alert('Please login first');
        return;
    }

    const title = document.getElementById('articleTitle').value;
    const content = document.getElementById('articleContent').value;
    const category = document.getElementById('articleCategory').value;
    const image_url = document.getElementById('articleImage').value;

    fetch(`${API_URL}/articles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: currentUser.id, title, content, category, image_url })
    })
        .then((res) => res.json())
        .then(() => {
            closeArticleForm();
            document.querySelector('.article-form form').reset();
            loadArticles();
        })
        .catch((err) => alert('Error: ' + err.message));
}

function loadArticles(category = null) {
    const url = category ? `${API_URL}/articles?category=${category}` : `${API_URL}/articles`;

    fetch(url)
        .then((res) => res.json())
        .then((articles) => {
            const container = document.getElementById('articlesContainer');
            container.innerHTML = '';

            articles.forEach((article) => {
                const preview = article.content.substring(0, 100) + '...';
                const articleEl = document.createElement('div');
                articleEl.className = 'article-card';
                articleEl.innerHTML = `
          ${article.image_url ? `<img src="${article.image_url}" alt="Article" class="article-image">` : ''}
          <div class="article-body">
            <span class="article-category">${article.category}</span>
            <h3>${article.title}</h3>
            <p class="article-preview">${preview}</p>
            <div class="article-meta">
              <div class="article-author">
                <img src="${article.avatar || 'https://via.placeholder.com/30'}" alt="Avatar" class="article-avatar">
                <span>${article.username}</span>
              </div>
              <span>${new Date(article.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        `;
                container.appendChild(articleEl);
            });
        })
        .catch((err) => console.error('Error loading articles:', err));
}

// ===== INITIALIZATION =====

document.getElementById('authForm').addEventListener('submit', handleAuth);

// Initialize app
window.addEventListener('load', () => {
    if (currentUser) {
        showMainContent();
    }
});
