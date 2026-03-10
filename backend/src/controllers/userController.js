import User from '../models/User.js';

export async function getAllUsers(req, res) {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users);
}

export async function getDoctors(req, res) {
  const doctors = await User.find({ role: 'doctor' }).select('-password').sort({ name: 1 });
  res.json(doctors);
}

export async function getPatients(req, res) {
  const patients = await User.find({ role: 'patient' }).select('-password').sort({ name: 1 });
  res.json(patients);
}

export async function getMyProfile(req, res) {
  res.json(req.user);
}

export async function updateMyProfile(req, res) {
  const allowedFields = ['name', 'phone', 'age', 'gender'];
  const updates = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
  res.json(user);
}
