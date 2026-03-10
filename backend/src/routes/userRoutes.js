import { Router } from 'express';
import { getAllUsers, getDoctors, getPatients, getMyProfile, updateMyProfile } from '../controllers/userController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/me', protect, getMyProfile);
router.put('/me', protect, updateMyProfile);
router.get('/doctors', protect, getDoctors);
router.get('/patients', protect, authorize('doctor', 'admin'), getPatients);
router.get('/', protect, authorize('admin'), getAllUsers);

export default router;
