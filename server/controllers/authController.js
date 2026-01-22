const User = require('../models/User');
const jwt = require('jsonwebtoken');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
    const { email, password, role, firstName, lastName } = req.body;

    try {
        // Check if user already exists
        let user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create new user
        user = await User.create({
            email,
            password,
            role,
            firstName,
            lastName
        });

        // Respond with success message. We don't send a token on registration.
        // User must log in to get a token. This is a clear separation of concerns.
        res.status(201).json({
            success: true,
            message: 'Registration successful. Please log in.'
        });

    } catch (error) {
        res.status(500).json({ message: 'Server error during registration', error: error.message });
    }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
    const { email, password } = req.body;

    try {
        // Check for user
        const user = await User.findOne({ email }).select('+password');

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Check if password matches
        const isMatch = await user.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        
        // User is validated, create JWT
        const payload = {
            id: user._id,
            role: user.role
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: '1d' // Token expires in 1 day, good for this application
        });

        res.status(200).json({
            success: true,
            token,
            user: {
                id: user._id,
                role: user.role,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({ message: 'Server error during login', error: error.message });
    }
};
