// public/js/api.js
// This file will contain utility functions for making API calls to the backend.

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust if your backend runs on a different port/domain

/**
 * Generic function to make authenticated API requests.
 * @param {string} endpoint - The API endpoint (e.g., 'auth/login').
 * @param {string} method - HTTP method (GET, POST, PUT, DELETE).
 * @param {object} [data=null] - Request body data for POST/PUT.
 * @returns {Promise<object>} - JSON response from the API.
 * @throws {Error} - Throws an error if the network request fails or API returns an error status.
 */
async function apiRequest(endpoint, method, data = null) {
    const token = localStorage.getItem('token'); // Get JWT token from local storage
    const headers = {
        'Content-Type': 'application/json',
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
        method: method,
        headers: headers,
    };

    if (data) {
        config.body = JSON.stringify(data);
    }

    try {
        // Log request for debugging, useful in low-bandwidth scenarios
        console.log(`API Request: ${method} ${API_BASE_URL}/${endpoint}`, config);

        const response = await fetch(`${API_BASE_URL}/${endpoint}`, config);
        const responseData = await response.json(); // Always try to parse JSON

        // Optimize: Check response size for low-bandwidth consideration
        if (response.headers.has('Content-Length')) {
            console.log(`Response size for ${endpoint}: ${response.headers.get('Content-Length')} bytes`);
        } else {
            // Fallback for servers not sending Content-Length (e.g., compressed data)
            console.log(`Response data length for ${endpoint}: ${JSON.stringify(responseData).length} bytes`);
        }


        if (!response.ok) {
            // If response is not OK (e.g., 4xx, 5xx), throw an error with the message from the API
            const errorMessage = responseData.message || 'Something went wrong with the API request.';
            throw new Error(errorMessage);
        }

        return responseData;
    } catch (error) {
        // Log and re-throw the error for the calling function to handle
        console.error(`API Error on ${endpoint}:`, error);
        throw error; // Re-throw to propagate the error
    }
}

// Export specific API functions for easy access
// These will be used by auth.js, dashboard.js, chat.js
export const auth = {
    login: (email, password) => apiRequest('auth/login', 'POST', { email, password }),
    register: (email, password, role) => apiRequest('auth/register', 'POST', { email, password, role }),
};

export const appointments = {
    get: () => apiRequest('appointments', 'GET'),
    book: (doctorId, date, time) => apiRequest('appointments', 'POST', { doctorId, date, time }),
    // Additional appointment related calls
};

export const chat = {
    getMessages: (consultationId) => apiRequest(`chat/${consultationId}/messages`, 'GET'),
    sendMessage: (consultationId, message) => apiRequest(`chat/${consultationId}/messages`, 'POST', { message }),
};

export const history = {
    get: () => apiRequest('history', 'GET'),
};

export const user = {
    getProfile: () => apiRequest('users/profile', 'GET'),
    updateProfile: (profileData) => apiRequest('users/profile', 'PUT', profileData),
};

// Utility to handle logout across all pages
export function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole'); // Clear user role
    localStorage.removeItem('userId'); // Clear user ID if stored
    window.location.href = 'index.html'; // Redirect to login page
}

// Helper to check authentication status
export function isAuthenticated() {
    const token = localStorage.getItem('token');
    return !!token; // Returns true if token exists, false otherwise
}

// Helper to get user role
export function getUserRole() {
    return localStorage.getItem('userRole');
}
