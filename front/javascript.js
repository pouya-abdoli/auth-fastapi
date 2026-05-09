// auth.js
const API_URL = "http://localhost:8000";

// Toggle between login and signup forms
function toggleForms(target) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const brandTitle = document.querySelector('.brand-section h1');
    const brandText = document.querySelector('.brand-section p');

    // Clear any error/success messages
    document.getElementById('login-error').style.display = 'none';
    document.getElementById('signup-error').style.display = 'none';
    document.getElementById('signup-success').style.display = 'none';

    if (target === 'signup') {
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
        brandTitle.textContent = "Join Us.";
        brandText.textContent = "Create your account and start connecting with the world.";
    } else {
        signupForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
        brandTitle.textContent = "Hello, Friend.";
        brandText.textContent = "Enter your personal details and start your journey with us.";
    }
}

// Handle Signup
document.getElementById('signupForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;
    const errorMsg = document.getElementById('signup-error');
    const successMsg = document.getElementById('signup-success');

    errorMsg.style.display = 'none';
    successMsg.style.display = 'none';

    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            successMsg.textContent = 'Account created successfully! Please sign in.';
            successMsg.style.display = 'block';

            // Clear form
            document.getElementById('signup-username').value = '';
            document.getElementById('signup-password').value = '';

            // Switch to login after 2.5 seconds
            setTimeout(() => toggleForms('login'), 2500);
        } else {
            errorMsg.textContent = data.detail || 'Signup failed';
            errorMsg.style.display = 'block';
        }
    } catch (error) {
        errorMsg.textContent = 'Connection error. Please try again.';
        errorMsg.style.display = 'block';
    }
});

// Handle Login
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    const errorMsg = document.getElementById('login-error');

    errorMsg.style.display = 'none';

    try {
        const formData = new FormData();
        formData.append('username', username);
        formData.append('password', password);

        const response = await fetch(`${API_URL}/token`, {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            // Store the token
            localStorage.setItem('access_token', data.access_token);
            localStorage.setItem('username', username);

            // Redirect to protected page or show success
            alert('Login successful!');
            console.log('Token:', data.access_token);

            // Example: Get user info
            getUserInfo(data.access_token);
        } else {
            errorMsg.textContent = data.detail || 'Invalid credentials';
            errorMsg.style.display = 'block';
        }
    } catch (error) {
        errorMsg.textContent = 'Connection error. Please try again.';
        errorMsg.style.display = 'block';
    }
});

// Get current user info (example of using the token)
async function getUserInfo(token) {
    try {
        const response = await fetch(`${API_URL}/users/me`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        const user = await response.json();
        console.log('User info:', user);
    } catch (error) {
        console.error('Error fetching user info:', error);
    }
}

// Check if user is already logged in
window.onload = function () {
    const token = localStorage.getItem('access_token');
    if (token) {
        console.log('User is already logged in');
        // Optionally redirect to dashboard
    }
};