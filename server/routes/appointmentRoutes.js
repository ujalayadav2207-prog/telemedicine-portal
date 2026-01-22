const express = require('express');
const router = express.Router();
const {
    getAppointments,
    createAppointment,
    updateAppointmentStatus
} = require('../controllers/appointmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

// @route   GET api/appointments
// @desc    Get all appointments for the current user
// @access  Private
router.get('/', protect, getAppointments);

// @route   POST api/appointments
// @desc    Create a new appointment
// @access  Private (Patients only)
router.post('/', protect, authorize('patient'), createAppointment);

// @route   PUT api/appointments/:id
// @desc    Update appointment status
// @access  Private
router.put('/:id', protect, updateAppointmentStatus);


module.exports = router;
