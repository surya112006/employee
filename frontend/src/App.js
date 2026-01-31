import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import EmployeeList from './components/EmployeeList';
import LeaveRequests from './components/LeaveRequests';
import AddEmployee from './components/AddEmployee';
import DepartmentList from './components/DepartmentList';
import Attendance from './components/Attendance';
import RequestLeave from './components/RequestLeave';

function Nav() {
  const location = useLocation();
  
  return (
    <nav>
      <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Dashboard</Link>
      <Link to="/employees" className={`nav-link ${location.pathname === '/employees' ? 'active' : ''}`}>Employees</Link>
      <Link to="/add-employee" className={`nav-link ${location.pathname === '/add-employee' ? 'active' : ''}`}>Add Employee</Link>
      <Link to="/departments" className={`nav-link ${location.pathname === '/departments' ? 'active' : ''}`}>Departments</Link>
      <Link to="/attendance" className={`nav-link ${location.pathname === '/attendance' ? 'active' : ''}`}>Attendance</Link>
      <Link to="/request-leave" className={`nav-link ${location.pathname === '/request-leave' ? 'active' : ''}`}>Request Leave</Link>
      <Link to="/leaves" className={`nav-link ${location.pathname === '/leaves' ? 'active' : ''}`}>Leave Requests</Link>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Employee Management System</h1>
          <Nav />
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/employees" element={<EmployeeList />} />
            <Route path="/add-employee" element={<AddEmployee />} />
            <Route path="/departments" element={<DepartmentList />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/request-leave" element={<RequestLeave />} />
            <Route path="/leaves" element={<LeaveRequests />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;