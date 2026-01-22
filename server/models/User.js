const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Sub-schema for the emergency contact
const EmergencyContactSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
    },
    relationship: {
        type: String,
        trim: true,
    },
    phone: {
        type: String,
        trim: true,
    }
}, { _id: false }); // _id is not needed for this sub-document

const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
        match: [
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            'Please provide a valid email'
        ]
    },
    password: {
        type: String,
        required: [true, 'Please provide a password'],
        minlength: 6,
        select: false // Do not return password by default on queries
    },
    role: {
        type: String,
        enum: ['patient', 'doctor'],
        required: [true, 'Please specify a role'],
        default: 'patient'
    },
    // Adding personal details which will be useful for both patient and doctor
    firstName: {
        type: String,
        trim: true
    },
    lastName: {
        type: String,
        trim: true
    },
    phone: {
        type: String,
        trim: true
    },
    // Specific field for patient's emergency contact
    emergencyContact: {
        type: EmergencyContactSchema,
        // This field is not required, a user can add it later
    }
}, {
    timestamps: true // Add createdAt and updatedAt timestamps
});

// Encrypt password using bcrypt before saving the user
UserSchema.pre('save', async function(next) {
    // Only run this function if password was actually modified
    if (!this.isModified('password')) {
        return next();
    }

    // Generate a salt
    const salt = await bcrypt.genSalt(10);
    // Hash the password with the salt
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Method to compare entered password with the hashed password in the database
UserSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};


const User = mongoose.model('User', UserSchema);

module.exports = User;
