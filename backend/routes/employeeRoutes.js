import express from 'express';
import {
  addEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee
} from '../controller/employeeController.js';

const router = express.Router();

// Employee routes
router.post('/add', addEmployee);
router.get('/all', getAllEmployees);
router.get('/:id', getEmployeeById);
router.put('/:id', updateEmployee);
router.delete('/:id', deleteEmployee);

export default router;