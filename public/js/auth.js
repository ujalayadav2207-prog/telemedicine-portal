// public/js/auth.js
import { auth, logout } from './api.js';

document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('auth-form');
    const loginButton = document.getElementById('login-button');
    const registerButton = document.getElementById('register-button');
    const authMessage = document.getElementById('auth-message');

    // Redirect to dashboard if already logged in
    if (localStorage.getItem('token')) {
        window.location.href = 'dashboard.html';
        return;
    }

    if (authForm) {
        authForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Prevent default form submission

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value;

            // Simple client-side validation
            if (!email || !password) {
                authMessage.textContent = 'Please enter both email and password.';
                authMessage.className = 'message error';
                return;
            }

            // Determine if login or register was clicked
            if (e.submitter.id === 'login-button') {
                try {
                    const data = await auth.login(email, password);
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('userRole', data.user.role); // Store user role
                    localStorage.setItem('userId', data.user.id); // Store user ID
                    authMessage.textContent = 'Login successful! Redirecting...';
                    authMessage.className = 'message success';
                    window.location.href = 'dashboard.html'; // Redirect to dashboard
                } catch (error) {
                    authMessage.textContent = error.message || 'Login failed. Please check your credentials.';
                    authMessage.className = 'message error';
                }
            }
        });

        if (registerButton) {
            registerButton.addEventListener('click', async () => {
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;
                const role = document.getElementById('role').value;

                if (!email || !password) {
                    authMessage.textContent = 'Please enter both email and password for registration.';
                    authMessage.className = 'message error';
                    return;
                }

                try {
                    const data = await auth.register(email, password, role);
                    authMessage.textContent = data.message || 'Registration successful! Please log in.';
                    authMessage.className = 'message success';
                    // Clear form or redirect to login
                    authForm.reset();
                } catch (error) {
                    authMessage.textContent = error.message || 'Registration failed.';
                    authMessage.className = 'message error';
                }
            });
        }
    }

    // Logout button handler (if present on index.html, though typically on dashboard)
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            logout();
        });
    }
});
