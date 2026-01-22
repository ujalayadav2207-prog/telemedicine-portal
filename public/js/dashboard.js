// public/js/dashboard.js
import { logout, isAuthenticated, getUserRole, user, appointments, history } from './api.js';

document.addEventListener('DOMContentLoaded', async () => {
    // Redirect to login if not authenticated
    if (!isAuthenticated()) {
        window.location.href = 'index.html';
        return;
    }

    // --- DOM Elements ---
    const welcomeMessage = document.getElementById('welcome-message');
    const userRoleSpan = document.getElementById('user-role');
    const logoutButton = document.getElementById('logout-button');
    const appointmentsLink = document.getElementById('appointments-link');
    const historyLink = document.getElementById('history-link');
    const chatLink = document.getElementById('chat-link');

    const appointmentsSection = document.getElementById('appointments-section');
    const historySection = document.getElementById('history-section');
    const bookAppointmentButton = document.getElementById('book-appointment-button');

    // Emergency Contact Elements
    const emergencyContactDisplay = document.getElementById('emergency-contact-display');
    const editEcButton = document.getElementById('edit-emergency-contact-button');
    const ecForm = document.getElementById('emergency-contact-form');
    const cancelEcButton = document.getElementById('cancel-ec-button');
    const ecMessage = document.getElementById('ec-message');


    // --- Functions ---

    // Load all user profile data
    async function loadProfileData() {
        try {
            const profile = await user.getProfile();

            // Update welcome message with user's name
            const userName = profile.firstName || getUserRole();
            welcomeMessage.textContent = `Welcome, ${userName.charAt(0).toUpperCase() + userName.slice(1)}!`;
            userRoleSpan.textContent = profile.role;

            // Update emergency contact display
            if (profile.emergencyContact && profile.emergencyContact.name) {
                emergencyContactDisplay.innerHTML = `
                    <p><strong>Name:</strong> ${profile.emergencyContact.name}</p>
                    <p><strong>Relationship:</strong> ${profile.emergencyContact.relationship}</p>
                    <p><strong>Phone:</strong> ${profile.emergencyContact.phone}</p>
                `;
                editEcButton.textContent = 'Update Contact';
            } else {
                emergencyContactDisplay.innerHTML = '<p>No emergency contact set. Please add one.</p>';
                editEcButton.textContent = 'Add Contact';
            }
        } catch (error) {
            console.error('Failed to load profile data:', error);
            welcomeMessage.textContent = `Welcome! (Could not load profile)`;
        }
    }

    // Function to show/hide sections
    function showSection(sectionName) {
        appointmentsSection.style.display = 'none';
        historySection.style.display = 'none';
        // Add other sections here to hide them

        if (sectionName === 'appointments') {
            appointmentsSection.style.display = 'block';
        } else if (sectionName === 'history') {
            historySection.style.display = 'block';
        }
    }

    async function loadAppointments() {
        const appointmentList = document.getElementById('appointment-list');
        appointmentList.innerHTML = '<p>Loading appointments...</p>';
        try {
            // This is a placeholder, as the backend route is not yet fully implemented
            appointmentList.innerHTML = '<p>No upcoming appointments.</p>';
        } catch (error) {
            console.error('Error loading appointments:', error);
            appointmentList.innerHTML = `<p class="message error">Failed to load appointments.</p>`;
        }
    }

    async function loadHistory() {
        const historyList = document.getElementById('history-list');
        historyList.innerHTML = '<p>Loading visit history...</p>';
        try {
            // This is a placeholder
            historyList.innerHTML = '<p>No past visits.</p>';
        } catch (error) {
            console.error('Error loading history:', error);
            historyList.innerHTML = `<p class="message error">Failed to load history.</p>`;
        }
    }
    
    // --- Event Listeners ---

    if (logoutButton) {
        logoutButton.addEventListener('click', () => logout());
    }
    if (appointmentsLink) {
        appointmentsLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('appointments');
            loadAppointments();
        });
    }
    if (historyLink) {
        historyLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('history');
            loadHistory();
        });
    }
    if (chatLink) {
        chatLink.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'consultation.html';
        });
    }
    if (bookAppointmentButton) {
        bookAppointmentButton.addEventListener('click', () => alert('Booking appointment feature coming soon!'));
    }

    // Emergency Contact Event Listeners
    if (editEcButton) {
        editEcButton.addEventListener('click', () => {
            ecForm.style.display = 'block'; // Show the form
            editEcButton.style.display = 'none'; // Hide the button
        });
    }
    if (cancelEcButton) {
        cancelEcButton.addEventListener('click', () => {
            ecForm.style.display = 'none'; // Hide the form
            editEcButton.style.display = 'inline-block'; // Show the button
            ecMessage.textContent = ''; // Clear any messages
        });
    }
    if (ecForm) {
        ecForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(ecForm);
            const emergencyContact = {
                name: formData.get('name'),
                relationship: formData.get('relationship'),
                phone: formData.get('phone'),
            };

            try {
                await user.updateProfile({ emergencyContact });
                ecMessage.textContent = 'Emergency contact saved successfully!';
                ecMessage.className = 'message success';
                
                // Hide form and show button
                ecForm.style.display = 'none';
                editEcButton.style.display = 'inline-block';
                
                // Reload profile data to show the update
                loadProfileData();

            } catch (error) {
                console.error('Failed to save emergency contact:', error);
                ecMessage.textContent = `Error: ${error.message}`;
                ecMessage.className = 'message error';
            }
        });
    }


    // --- Initial Load ---
    loadProfileData(); // Load user profile on page load
    showSection('appointments'); // Show appointments section by default
});
