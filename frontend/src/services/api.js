const API_BASE_URL = 'http://localhost:5000/api';

// Employee API calls
export const employeeAPI = {
  // Add new employee
  addEmployee: async (data) => {
    const response = await fetch(`${API_BASE_URL}/employees/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Get all employees
  getAllEmployees: async () => {
    const response = await fetch(`${API_BASE_URL}/employees/all`);
    return response.json();
  },

  // Get employee by ID
  getEmployeeById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/employees/${id}`);
    return response.json();
  },

  // Update employee
  updateEmployee: async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Delete employee
  deleteEmployee: async (id) => {
    const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },
};

// Department API calls
export const departmentAPI = {
  // Add new department
  addDepartment: async (data) => {
    const response = await fetch(`${API_BASE_URL}/departments/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Get all departments
  getAllDepartments: async () => {
    const response = await fetch(`${API_BASE_URL}/departments/all`);
    return response.json();
  },
};

// Attendance API calls
export const attendanceAPI = {
  // Mark attendance
  markAttendance: async (data) => {
    const response = await fetch(`${API_BASE_URL}/attendance/mark`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Get all attendance
  getAllAttendance: async () => {
    const response = await fetch(`${API_BASE_URL}/attendance/all`);
    return response.json();
  },

  // Get attendance by employee
  getAttendanceByEmployee: async (employeeId) => {
    const response = await fetch(`${API_BASE_URL}/attendance/employee/${employeeId}`);
    return response.json();
  },
};

// Leave API calls
export const leaveAPI = {
  // Request leave
  requestLeave: async (data) => {
    const response = await fetch(`${API_BASE_URL}/leaves/request`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Get all leave requests
  getAllLeaves: async () => {
    const response = await fetch(`${API_BASE_URL}/leaves/all`);
    return response.json();
  },

  // Get leaves by employee
  getLeavesByEmployee: async (employeeId) => {
    const response = await fetch(`${API_BASE_URL}/leaves/employee/${employeeId}`);
    return response.json();
  },

  // Update leave status
  updateLeaveStatus: async (id, status) => {
    const response = await fetch(`${API_BASE_URL}/leaves/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });
    return response.json();
  },
};