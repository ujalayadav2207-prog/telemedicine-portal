// public/js/chat.js
import { logout, isAuthenticated, chat } from './api.js';

document.addEventListener('DOMContentLoaded', async () => {
    // Redirect to login if not authenticated
    if (!isAuthenticated()) {
        window.location.href = 'index.html';
        return;
    }

    const chatMessagesDiv = document.getElementById('chat-messages');
    const chatForm = document.getElementById('chat-form');
    const chatInputField = document.getElementById('chat-input-field');
    const logoutButtonChat = document.getElementById('logout-button-chat');

    // Placeholder for actual consultation ID - In a real app, this would come from a URL parameter
    // or selected appointment. For now, we'll use a dummy ID.
    const consultationId = 'dummyConsultationId123';

    if (logoutButtonChat) {
        logoutButtonChat.addEventListener('click', () => {
            logout();
        });
    }

    async function loadChatMessages() {
        try {
            // Clear existing messages to avoid duplicates on reload
            chatMessagesDiv.innerHTML = '<p>Loading messages...</p>';
            const messages = await chat.getMessages(consultationId);

            if (messages && messages.length > 0) {
                chatMessagesDiv.innerHTML = ''; // Clear loading message
                messages.forEach(msg => displayMessage(msg.sender, msg.content, msg.timestamp));
            } else {
                chatMessagesDiv.innerHTML = '<p>No messages yet. Start the conversation!</p>';
            }
            scrollToBottom();
        } catch (error) {
            console.error('Error loading chat messages:', error);
            chatMessagesDiv.innerHTML = `<p class="message error">Failed to load chat: ${error.message}</p>`;
        }
    }

    function displayMessage(sender, content, timestamp) {
        const messageElement = document.createElement('p');
        messageElement.classList.add('chat-message');
        messageElement.classList.add(sender === 'current_user' ? 'sent' : 'received'); // 'current_user' needs to be determined dynamically

        // For now, let's assume 'Patient' for the user and 'Doctor' for the other party.
        // This will need to be dynamic based on the actual logged-in user's role and the message sender's role.
        const displayName = (sender === localStorage.getItem('userId')) ? 'You' : 'Other Party'; // Refine this later
        messageElement.innerHTML = `<span>${displayName}:</span> ${content}`;
        // Optionally add timestamp: new Date(timestamp).toLocaleTimeString()

        chatMessagesDiv.appendChild(messageElement);
        scrollToBottom();
    }

    function scrollToBottom() {
        chatMessagesDiv.scrollTop = chatMessagesDiv.scrollHeight;
    }

    if (chatForm) {
        chatForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const messageContent = chatInputField.value.trim();

            if (messageContent) {
                // Display message immediately for better UX
                displayMessage(localStorage.getItem('userId'), messageContent, new Date());
                chatInputField.value = ''; // Clear input field

                try {
                    // Send message to API
                    await chat.sendMessage(consultationId, messageContent);
                    // No need to re-load all messages if displaying immediately.
                    // A real-time chat would use websockets.
                } catch (error) {
                    console.error('Error sending message:', error);
                    // Optionally, revert the message display or show an error
                    // For low-bandwidth, consider showing a "failed to send" indicator.
                }
            }
        });
    }

    // Load initial messages
    loadChatMessages();

    // In a real application, you would set up a polling mechanism (for low-bandwidth)
    // or WebSockets (for better real-time) to receive new messages.
    // For simplicity, we'll just load once.
    // setInterval(loadChatMessages, 5000); // Poll every 5 seconds (adjust for bandwidth)
});
