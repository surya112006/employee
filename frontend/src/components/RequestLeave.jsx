import React, { useState, useEffect } from 'react';
import { leaveAPI, employeeAPI } from '../services/api';

const RequestLeave = () => {
  const [formData, setFormData] = useState({
    employeeId: '',
    reason: ''
  });
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadEmployees();
  }, []);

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await leaveAPI.requestLeave(formData);
      if (response.success) {
        setMessage('Leave request submitted successfully!');
        setFormData({ employeeId: '', reason: '' });
      } else {
        setMessage('Error submitting leave request: ' + response.message);
      }
    } catch (error) {
      setMessage('Error submitting leave request: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="request-leave">
      <h2>Request Leave</h2>
      <form onSubmit={handleSubmit} className="leave-form">
        <div className="form-group">
          <label htmlFor="employeeId">Select Employee:</label>
          <select
            id="employeeId"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            required
          >
            <option value="">Select an employee</option>
            {employees.map(employee => (
              <option key={employee._id} value={employee._id}>
                {employee.name} - {employee.email}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="reason">Reason for Leave:</label>
          <textarea
            id="reason"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            placeholder="Please provide a detailed reason for your leave request..."
            rows="5"
            required
          />
        </div>

        <div className="form-info">
          <p><strong>Note:</strong> Your leave request will be submitted to the admin for approval.</p>
          <p>You will receive a notification once your request is reviewed.</p>
        </div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Submitting...' : 'Submit Leave Request'}
        </button>

        {message && (
          <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
};

export default RequestLeave;