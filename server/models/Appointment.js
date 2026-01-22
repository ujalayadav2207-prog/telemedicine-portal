const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    appointmentDate: {
        type: Date,
        required: [true, 'Please provide an appointment date'],
    },
    // Storing time separately can be simpler for scheduling logic,
    // especially if you have fixed slots.
    appointmentTime: {
        type: String, 
        required: [true, 'Please provide an appointment time'],
    },
    reason: {
        type: String,
        trim: true,
        maxlength: [500, 'Reason cannot be more than 500 characters']
    },
    status: {
        type: String,
        enum: ['scheduled', 'completed', 'cancelled', 'no-show'],
        default: 'scheduled',
    },
    // A link to the chat/consultation, can be generated upon creation
    consultationLink: {
        type: String,
    }
}, {
    timestamps: true
});

// To prevent a patient from booking multiple appointments with the same doctor at the same time
AppointmentSchema.index({ doctor: 1, appointmentDate: 1, appointmentTime: 1 }, { unique: true });

const Appointment = mongoose.model('Appointment', AppointmentSchema);

module.exports = Appointment;
