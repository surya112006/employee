import express from 'express';
import {
  markAttendance,
  getAllAttendance,
  getAttendanceByEmployee,
  getAttendanceByDate
} from '../controller/attendanceController.js';

const router = express.Router();

// Attendance routes
router.post('/mark', markAttendance);
router.get('/all', getAllAttendance);
router.get('/employee/:employeeId', getAttendanceByEmployee);
router.get('/date/:date', getAttendanceByDate);

export default router;