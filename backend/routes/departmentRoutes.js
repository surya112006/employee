import express from 'express';
import {
  addDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment
} from '../controller/departmentController.js';

const router = express.Router();

// Department routes
router.post('/add', addDepartment);
router.get('/all', getAllDepartments);
router.get('/:id', getDepartmentById);
router.put('/:id', updateDepartment);
router.delete('/:id', deleteDepartment);

export default router;