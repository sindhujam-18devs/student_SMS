import { Router } from 'express';
import {
  createStudent,
  deleteStudent,
  getDashboard,
  getStudent,
  getStudents,
  updateStudent,
} from '../controllers/studentController.js';
import { validateStudent } from '../middleware/validateStudent.js';

const router = Router();

router.get('/stats', getDashboard);
router.get('/', getStudents);
router.post('/', validateStudent, createStudent);
router.get('/:id', getStudent);
router.put('/:id', validateStudent, updateStudent);
router.delete('/:id', deleteStudent);

export default router;
