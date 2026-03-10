import Appointment from '../models/Appointment.js';

export async function createAppointment(req, res) {
  const { doctorId, appointmentDate, timeSlot, reason } = req.body;
  const appointment = await Appointment.create({
    patientId: req.user._id,
    doctorId,
    appointmentDate,
    timeSlot,
    reason
  });
  res.status(201).json(appointment);
}

export async function getMyAppointments(req, res) {
  const appointments = await Appointment.find({ patientId: req.user._id })
    .populate('doctorId', 'name specialization email')
    .sort({ createdAt: -1 });
  res.json(appointments);
}

export async function getDoctorAppointments(req, res) {
  const appointments = await Appointment.find({ doctorId: req.user._id })
    .populate('patientId', 'name email phone age gender')
    .sort({ createdAt: -1 });
  res.json(appointments);
}

export async function getAllAppointments(req, res) {
  const appointments = await Appointment.find()
    .populate('patientId', 'name email')
    .populate('doctorId', 'name specialization')
    .sort({ createdAt: -1 });
  res.json(appointments);
}

export async function updateAppointmentStatus(req, res) {
  const { status } = req.body;
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ message: 'Appointment not found.' });

  appointment.status = status;
  await appointment.save();
  res.json(appointment);
}
