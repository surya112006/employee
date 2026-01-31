import express from 'express';
import {
  requestLeave,
  getAllLeaves,
  getLeavesByEmployee,
  updateLeaveStatus,
  deleteLeave
} from '../controller/leaveController.js';

const router = express.Router();

// Leave routes
router.post('/request', requestLeave);
router.get('/all', getAllLeaves);
router.get('/employee/:employeeId', getLeavesByEmployee);
router.put('/:id/status', updateLeaveStatus);
router.delete('/:id', deleteLeave);

export default router;