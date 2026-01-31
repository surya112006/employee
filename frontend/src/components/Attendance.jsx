import React, { useState, useEffect } from 'react';
import { attendanceAPI, employeeAPI } from '../services/api';

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadEmployees();
    loadAttendanceRecords();
  }, [selectedDate]);

  const loadEmployees = async () => {
    try {
      const response = await employeeAPI.getAllEmployees();
      if (response.success) {
        setEmployees(response.data);
      }
    } catch (error) {
      console.error('Error loading employees:', error);
    }
  };

  const loadAttendanceRecords = async () => {
    try {
      const response = await attendanceAPI.getAttendanceByDate(selectedDate);
      if (response.success) {
        setAttendanceRecords(response.data);
      }
    } catch (error) {
      console.error('Error loading attendance:', error);
    }
  };

  const markAttendance = async (employeeId, status) => {
    setLoading(true);
    setMessage('');

    try {
      const response = await attendanceAPI.markAttendance({
        employeeId,
        date: selectedDate,
        status
      });

      if (response.success) {
        setMessage('Attendance marked successfully!');
        loadAttendanceRecords(); // Refresh the records
      } else {
        setMessage('Error marking attendance: ' + response.message);
      }
    } catch (error) {
      setMessage('Error marking attendance: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const getAttendanceStatus = (employeeId) => {
    const record = attendanceRecords.find(record => record.employeeId._id === employeeId);
    return record ? record.status : null;
  };

  return (
    <div className="attendance">
      <h2>Attendance Management</h2>

      <div className="attendance-controls">
        <div className="date-selector">
          <label htmlFor="date">Select Date:</label>
          <input
            type="date"
            id="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
      </div>

      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="attendance-list">
        <h3>Mark Attendance for {new Date(selectedDate).toLocaleDateString()}</h3>
        <div className="attendance-grid">
          {employees.map(employee => {
            const currentStatus = getAttendanceStatus(employee._id);
            return (
              <div key={employee._id} className="attendance-card">
                <div className="employee-info">
                  <h4>{employee.name}</h4>
                  <p>{employee.email}</p>
                  <p>Department: {employee.departmentId ? employee.departmentId.name : 'Not assigned'}</p>
                </div>
                <div className="attendance-actions">
                  {currentStatus ? (
                    <div className={`status ${currentStatus.toLowerCase()}`}>
                      {currentStatus}
                    </div>
                  ) : (
                    <div className="mark-buttons">
                      <button
                        className="present-btn"
                        onClick={() => markAttendance(employee._id, 'Present')}
                        disabled={loading}
                      >
                        Present
                      </button>
                      <button
                        className="absent-btn"
                        onClick={() => markAttendance(employee._id, 'Absent')}
                        disabled={loading}
                      >
                        Absent
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Attendance;