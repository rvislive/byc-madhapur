import { Router } from 'express';
import studentController from './student.controller.js';
import { protect, admin, employer } from '../../middleware/auth.middleware.js';

const router = Router();

// Routes for student management
router.post('/', protect, employer, studentController.NewStudentRegister);
router.get('/', protect, employer, studentController.getAllNewStudents);

// Routes for specific student operations
router.get('/:id', protect, employer, studentController.getStudentById);
router.put('/:id', protect, employer, studentController.updateStudent);
router.delete('/:id', protect, admin, studentController.deleteStudent);


export default router;