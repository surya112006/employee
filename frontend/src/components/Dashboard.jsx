import React, { useState, useEffect } from 'react';
import { employeeAPI, departmentAPI, attendanceAPI, leaveAPI } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    totalAttendance: 0,
    pendingLeaves: 0
  });

  useEffect(() => {
    loadDashboardStats();
  }, []);

  const loadDashboardStats = async () => {
    try {
      const [employeesRes, departmentsRes, attendanceRes, leavesRes] = await Promise.all([
        employeeAPI.getAllEmployees(),
        departmentAPI.getAllDepartments(),
        attendanceAPI.getAllAttendance(),
        leaveAPI.getAllLeaves()
      ]);

      if (employeesRes.success) {
        setStats(prev => ({ ...prev, totalEmployees: employeesRes.data.length }));
      }
      if (departmentsRes.success) {
        setStats(prev => ({ ...prev, totalDepartments: departmentsRes.data.length }));
      }
      if (attendanceRes.success) {
        setStats(prev => ({ ...prev, totalAttendance: attendanceRes.data.length }));
      }
      if (leavesRes.success) {
        const pendingLeaves = leavesRes.data.filter(leave => leave.status === 'Pending').length;
        setStats(prev => ({ ...prev, pendingLeaves }));
      }
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
    }
  };

  return (
    <div className="dashboard">
      <h1>Employee Management Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Employees</h3>
          <p className="stat-number">{stats.totalEmployees}</p>
        </div>
        <div className="stat-card">
          <h3>Departments</h3>
          <p className="stat-number">{stats.totalDepartments}</p>
        </div>
        <div className="stat-card">
          <h3>Attendance Records</h3>
          <p className="stat-number">{stats.totalAttendance}</p>
        </div>
        <div className="stat-card">
          <h3>Pending Leave Requests</h3>
          <p className="stat-number">{stats.pendingLeaves}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;