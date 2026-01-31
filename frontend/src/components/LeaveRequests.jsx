import React, { useState, useEffect } from 'react';
import { leaveAPI } from '../services/api';

const LeaveRequests = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaves();
  }, []);

  const loadLeaves = async () => {
    try {
      const response = await leaveAPI.getAllLeaves();
      if (response.success) {
        setLeaves(response.data);
      }
    } catch (error) {
      console.error('Error loading leave requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await leaveAPI.updateLeaveStatus(id, status);
      loadLeaves(); // Reload the list
    } catch (error) {
      console.error('Error updating leave status:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return 'green';
      case 'Rejected': return 'red';
      default: return 'orange';
    }
  };

  if (loading) {
    return <div>Loading leave requests...</div>;
  }

  return (
    <div className="leave-requests">
      <h2>Leave Requests</h2>
      <div className="leave-list">
        {leaves.map(leave => (
          <div key={leave._id} className="leave-card">
            <div className="leave-info">
              <h3>{leave.employeeId ? leave.employeeId.name : 'Unknown Employee'}</h3>
              <p>Reason: {leave.reason}</p>
              <p>Status: <span style={{ color: getStatusColor(leave.status) }}>{leave.status}</span></p>
              <p>Requested: {new Date(leave.createdAt).toLocaleDateString()}</p>
            </div>
            {leave.status === 'Pending' && (
              <div className="leave-actions">
                <button
                  className="approve-btn"
                  onClick={() => handleStatusUpdate(leave._id, 'Approved')}
                >
                  Approve
                </button>
                <button
                  className="reject-btn"
                  onClick={() => handleStatusUpdate(leave._id, 'Rejected')}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeaveRequests;