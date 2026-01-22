const User = require('../models/User');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = async (req, res) => {
    try {
        // req.user is attached by the auth middleware
        // We find the user by ID from the token but exclude the password
        const user = await User.findById(req.user.id).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update user profile (including emergency contact)
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res) => {
    try {
        let user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // The fields that can be updated.
        // We are careful to not allow changing role, email, or password here.
        const { firstName, lastName, phone, emergencyContact } = req.body;

        // Update fields if they are provided in the request body
        if (firstName) user.firstName = firstName;
        if (lastName) user.lastName = lastName;
        if (phone) user.phone = phone;

        // The emergency contact is an object. We can receive the whole object.
        // For low-bandwidth, it's better to update the whole object at once than individual fields.
        if (emergencyContact) {
            user.emergencyContact = emergencyContact;
        }

        const updatedUser = await user.save();

        // Return the updated user, excluding the password.
        const userResponse = await User.findById(updatedUser._id).select('-password');

        res.status(200).json(userResponse);

    } catch (error) {
        res.status(500).json({ message: 'Server error while updating profile', error: error.message });
    }
};

// @desc    Get all doctors
// @route   GET /api/users/doctors
// @access  Private
exports.getDoctors = async (req, res) => {
    try {
        const doctors = await User.find({ role: 'doctor' }).select('firstName lastName');
        res.status(200).json(doctors);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
