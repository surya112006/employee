# Employee Management System

A comprehensive employee management system built with modern web technologies including Node.js, Express.js, React, and MongoDB.

## Features

- **Dashboard**: Overview of employees, departments, attendance, and leave requests
- **Employee Management**: Add, view, edit, and delete employees
- **Department Management**: Create and manage departments
- **Attendance Tracking**: Mark and view daily attendance records
- **Leave Management**: Request leaves and admin approval system
- **Role-based Access**: Admin and Employee roles with different permissions

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: React.js
- **Database**: MongoDB

## Project Structure

```
employee-management-system/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controller/
│   │   ├── employeeController.js
│   │   ├── departmentController.js
│   │   ├── attendanceController.js
│   │   └── leaveController.js
│   ├── model/
│   │   ├── employeeModel.js
│   │   ├── departmentModel.js
│   │   ├── attendanceModel.js
│   │   └── leaveModel.js
│   ├── routes/
│   │   ├── employeeRoutes.js
│   │   ├── departmentRoutes.js
│   │   ├── attendanceRoutes.js
│   │   └── leaveRoutes.js
│   ├── index.js
│   ├── seed.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Dashboard.jsx
    │   │   ├── EmployeeList.jsx
    │   │   ├── AddEmployee.jsx
    │   │   ├── DepartmentList.jsx
    │   │   ├── Attendance.jsx
    │   │   ├── RequestLeave.jsx
    │   │   └── LeaveRequests.jsx
    │   └── services/
    │       ├── api.js
    │       └── data.js
    ├── public/
    │   └── index.html
    ├── package.json
    └── App.js
```

## Features

- **Employee Management**: Add, view, edit, and delete employees
- **Department Management**: Create and manage departments
- **Attendance Tracking**: Mark and view attendance records
- **Leave Management**: Request leaves and admin approval system
- **Role-based Access**: Admin and Employee roles with different permissions

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: React.js
- **Database**: MongoDB

## Project Structure

```
mern-employee-management/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controller/
│   │   ├── employeeController.js
│   │   ├── departmentController.js
│   │   ├── attendanceController.js
│   │   └── leaveController.js
│   ├── model/
│   │   ├── employeeModel.js
│   │   ├── departmentModel.js
│   │   ├── attendanceModel.js
│   │   └── leaveModel.js
│   ├── routes/
│   │   ├── employeeRoutes.js
│   │   ├── departmentRoutes.js
│   │   ├── attendanceRoutes.js
│   │   └── leaveRoutes.js
│   ├── index.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Dashboard.jsx
    │   │   ├── EmployeeList.jsx
    │   │   ├── AddEmployee.jsx
    │   │   ├── DepartmentList.jsx
    │   │   ├── Attendance.jsx
    │   │   ├── RequestLeave.jsx
    │   │   └── LeaveRequests.jsx
    │   └── services/
    │       ├── api.js
    │       └── data.js
    ├── public/
    │   └── index.html
    ├── package.json
    └── App.js
```

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory and add:
   ```
   MONGO_URI=mongodb://localhost:27017/employee_management
   PORT=5000
   NODE_ENV=development
   ```

4. Start MongoDB service (if using local MongoDB)

5. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

## API Endpoints

### Employees
- `POST /api/employees/add` - Add new employee
- `GET /api/employees/all` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Departments
- `POST /api/departments/add` - Add new department
- `GET /api/departments/all` - Get all departments

### Attendance
- `POST /api/attendance/mark` - Mark attendance
- `GET /api/attendance/all` - Get all attendance records
- `GET /api/attendance/employee/:employeeId` - Get attendance by employee

### Leaves
- `POST /api/leaves/request` - Request leave
- `GET /api/leaves/all` - Get all leave requests
- `PUT /api/leaves/:id/status` - Update leave status

## Usage

1. Start both backend and frontend servers
2. Access the application at `http://localhost:3000`
3. Use the dashboard to view statistics
4. Manage employees, departments, attendance, and leave requests

## Database Models

### Employee
- name: String
- email: String (unique)
- role: String (admin/employee)
- departmentId: ObjectId (reference to Department)

### Department
- name: String (unique)

### Attendance
- employeeId: ObjectId (reference to Employee)
- date: String
- status: String (Present/Absent)

### Leave
- employeeId: ObjectId (reference to Employee)
- reason: String
- status: String (Pending/Approved/Rejected)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.