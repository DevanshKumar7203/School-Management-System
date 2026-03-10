import express from 'express';

const router = express.Router();
import { createTeacher, getTeacher, updateTeacher, deleteTeacher } from '../controllers/teacherController.js';
import { auth, authorize } from '../middleware/authMiddleware.js';

router.post('/teacher', auth, authorize('ADMIN'), createTeacher);

router.get('/teacher', auth, authorize('ADMIN'), getTeacher);

router.put('/teacher/:id', auth, authorize('ADMIN'), updateTeacher);

router.delete('/teacher/:id', auth, authorize('ADMIN'), deleteTeacher);

export default router;