const Appointment = require('../models/Appointment');
const User = require('../models/User');

// @desc    Get all appointments for a logged-in user (patient or doctor)
// @route   GET /api/appointments
// @access  Private
exports.getAppointments = async (req, res) => {
    try {
        let appointments;
        // Check the role of the logged-in user
        if (req.user.role === 'doctor') {
            // If doctor, find all appointments where they are the doctor
            appointments = await Appointment.find({ doctor: req.user.id })
                .populate('patient', 'firstName lastName email') // Populate with patient details
                .sort({ appointmentDate: -1 }); // Sort by most recent
        } else {
            // If patient, find all their appointments
            appointments = await Appointment.find({ patient: req.user.id })
                .populate('doctor', 'firstName lastName email') // Populate with doctor details
                .sort({ appointmentDate: -1 });
        }

        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create a new appointment
// @route   POST /api/appointments
// @access  Private (for patients)
exports.createAppointment = async (req, res) => {
    const { doctorId, appointmentDate, appointmentTime, reason } = req.body;
    
    // The patient ID comes from the logged-in user
    const patientId = req.user.id;

    try {
        // Validation: Check if the doctor exists
        const doctor = await User.findById(doctorId);
        if (!doctor || doctor.role !== 'doctor') {
            return res.status(404).json({ message: 'Doctor not found' });
        }

        // Create the new appointment
        const appointment = await Appointment.create({
            patient: patientId,
            doctor: doctorId,
            appointmentDate,
            appointmentTime,
            reason
        });

        res.status(201).json(appointment);
    } catch (error) {
        // Handle potential duplicate key error from the index
        if (error.code === 11000) {
            return res.status(400).json({ message: 'This appointment slot is already booked.' });
        }
        res.status(500).json({ message: 'Server error while creating appointment', error: error.message });
    }
};

// @desc    Update an appointment's status (e.g., to 'completed' or 'cancelled')
// @route   PUT /api/appointments/:id
// @access  Private
exports.updateAppointmentStatus = async (req, res) => {
    const { status } = req.body;
    const appointmentId = req.params.id;

    try {
        let appointment = await Appointment.findById(appointmentId);

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        // Authorization: Ensure the logged-in user is part of the appointment
        const isPatient = appointment.patient.toString() === req.user.id;
        const isDoctor = appointment.doctor.toString() === req.user.id;

        if (!isPatient && !isDoctor) {
            return res.status(403).json({ message: 'User not authorized to update this appointment' });
        }
        
        // Logic for who can set which status
        if (status === 'cancelled' && !isPatient) {
            return res.status(403).json({ message: 'Only patients can cancel their appointments.' });
        }
        
        if ((status === 'completed' || status === 'no-show') && !isDoctor) {
             return res.status(403).json({ message: 'Only doctors can complete an appointment.' });
        }

        appointment.status = status;
        await appointment.save();

        res.status(200).json(appointment);
    } catch (error) {
        res.status(500).json({ message: 'Server error while updating appointment', error: error.message });
    }
};
