# Telemedicine Portal

A secure, low-bandwidth-friendly telemedicine web platform designed for rural patients with limited access to medical specialists and low digital literacy.

## Table of Contents

- [Features](#features)
- [Technical Stack](#technical-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)

## Features

- **Patient and Doctor Role-based Authentication:** Secure login for different user types.
- **Appointment Booking and Follow-up System:** Schedule and manage consultations.
- **Lightweight Chat-based Consultation:** Text-first communication optimized for low bandwidth.
- **Secure Storage:** Prescriptions and visit history are stored securely.
- **Simple, Responsive UI:** Usable on low-end smartphones with a focus on clarity and accessibility.
- **Graceful Degradation:** System remains functional even with bandwidth drops.

## Technical Stack

- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Backend:** Node.js with Express
- **Database:** MongoDB
- **Security:** Encrypted data, protected routes, environment variables

## Project Structure

```
.
├── public/
│   ├── css/              # Frontend stylesheets
│   │   └── style.css
│   ├── js/               # Frontend JavaScript files
│   │   ├── auth.js       # Authentication logic
│   │   ├── dashboard.js  # Patient/Doctor dashboard logic
│   │   ├── chat.js       # Chat consultation logic
│   │   └── api.js        # API utility functions
│   ├── images/           # Optimized images and icons
│   ├── index.html        # Login/Landing page
│   ├── dashboard.html    # Main dashboard after login
│   └── consultation.html # Chat interface
├── server/
│   ├── controllers/      # Express controllers for handling requests
│   ├── models/           # Mongoose models for MongoDB schema
│   ├── routes/           # Express routes definitions
│   ├── middleware/       # Custom Express middleware (e.g., authentication)
│   ├── config/           # Server configurations (e.g., database connection)
│   │   └── db.js
│   ├── utils/            # Utility functions (e.g., encryption, JWT)
│   └── server.js         # Main backend server entry point
├── .env.example          # Example environment variables
├── .gitignore            # Specifies intentionally untracked files to ignore
├── README.md             # Project documentation
└── package.json          # Backend dependencies and scripts
```

## Setup Instructions

1.  **Clone the repository:**
    ```bash
    git clone [YOUR_GITHUB_REPO_URL_HERE]
    cd telemedicine-portal
    ```
2.  **Install Backend Dependencies:**
    Navigate to the `server` directory and install Node.js dependencies.
    ```bash
    cd server
    npm install
    ```
3.  **Environment Variables:**
    Create a `.env` file in the `server` directory based on `.env.example` and fill in your details.
    ```
    # server/.env
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret_key
    ```
4.  **Run the application:**
    ```bash
    cd server
    npm start
    ```
    The server will start on `http://localhost:5000` (or your specified PORT).
    Open `public/index.html` in your web browser to access the frontend.

## Usage

(Details on how to use the application will be added here as features are implemented.)

## Contributing

(Guidelines for contributing to the project will be added here.)

## License

(License information will be added here.)
