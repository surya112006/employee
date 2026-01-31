import React, { useState, useEffect } from 'react';
import { departmentAPI } from '../services/api';

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [newDepartment, setNewDepartment] = useState('');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      const response = await departmentAPI.getAllDepartments();
      if (response.success) {
        setDepartments(response.data);
      }
    } catch (error) {
      console.error('Error loading departments:', error);
      setMessage('Error loading departments');
    } finally {
      setLoading(false);
    }
  };

  const handleAddDepartment = async (e) => {
    e.preventDefault();
    if (!newDepartment.trim()) return;

    setAdding(true);
    setMessage('');

    try {
      const response = await departmentAPI.addDepartment({ name: newDepartment });
      if (response.success) {
        setDepartments([...departments, response.data]);
        setNewDepartment('');
        setMessage('Department added successfully!');
      } else {
        setMessage('Error adding department: ' + response.message);
      }
    } catch (error) {
      setMessage('Error adding department: ' + error.message);
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        // Note: You might want to add a delete endpoint to your backend
        setMessage('Delete functionality not implemented yet');
      } catch (error) {
        setMessage('Error deleting department: ' + error.message);
      }
    }
  };

  if (loading) {
    return <div>Loading departments...</div>;
  }

  return (
    <div className="department-list">
      <h2>Department Management</h2>

      <form onSubmit={handleAddDepartment} className="add-department-form">
        <input
          type="text"
          value={newDepartment}
          onChange={(e) => setNewDepartment(e.target.value)}
          placeholder="Enter department name"
          required
        />
        <button type="submit" disabled={adding}>
          {adding ? 'Adding...' : 'Add Department'}
        </button>
      </form>

      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="departments-grid">
        {departments.map(department => (
          <div key={department._id} className="department-card">
            <h3>{department.name}</h3>
            <p>Created: {new Date(department.createdAt).toLocaleDateString()}</p>
            <div className="card-actions">
              <button className="edit-btn">Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(department._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DepartmentList;