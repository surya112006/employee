import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Employee from './model/employeeModel.js';
import Department from './model/departmentModel.js';
import Attendance from './model/attendanceModel.js';
import Leave from './model/leaveModel.js';

// Load environment variables
dotenv.config();

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected for seeding");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await Employee.deleteMany();
    await Department.deleteMany();
    await Attendance.deleteMany();
    await Leave.deleteMany();

    console.log("Cleared existing data");

    // Create departments
    const departments = await Department.insertMany([
      { name: "HR" },
      { name: "IT" },
      { name: "Finance" },
      { name: "Marketing" }
    ]);

    console.log("Departments created:", departments.length);

    // Create employees
    const employees = await Employee.insertMany([
      {
        name: "John Doe",
        email: "john.doe@company.com",
        role: "admin",
        departmentId: departments[0]._id // HR
      },
      {
        name: "Jane Smith",
        email: "jane.smith@company.com",
        role: "employee",
        departmentId: departments[1]._id // IT
      },
      {
        name: "Bob Johnson",
        email: "bob.johnson@company.com",
        role: "employee",
        departmentId: departments[2]._id // Finance
      },
      {
        name: "Alice Brown",
        email: "alice.brown@company.com",
        role: "employee",
        departmentId: departments[3]._id // Marketing
      },
      {
        name: "Charlie Wilson",
        email: "charlie.wilson@company.com",
        role: "employee",
        departmentId: departments[1]._id // IT
      }
    ]);

    console.log("Employees created:", employees.length);

    // Create attendance records
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    const attendanceRecords = await Attendance.insertMany([
      {
        employeeId: employees[0]._id,
        date: today,
        status: "Present"
      },
      {
        employeeId: employees[1]._id,
        date: today,
        status: "Present"
      },
      {
        employeeId: employees[2]._id,
        date: today,
        status: "Absent"
      },
      {
        employeeId: employees[3]._id,
        date: yesterday,
        status: "Present"
      },
      {
        employeeId: employees[4]._id,
        date: yesterday,
        status: "Present"
      }
    ]);

    console.log("Attendance records created:", attendanceRecords.length);

    // Create leave requests
    const leaveRequests = await Leave.insertMany([
      {
        employeeId: employees[1]._id,
        reason: "Medical leave",
        status: "Pending"
      },
      {
        employeeId: employees[2]._id,
        reason: "Family emergency",
        status: "Approved"
      },
      {
        employeeId: employees[3]._id,
        reason: "Vacation",
        status: "Pending"
      }
    ]);

    console.log("Leave requests created:", leaveRequests.length);

    console.log("\n✅ Sample data seeded successfully!");
    console.log("📊 Summary:");
    console.log(`   - ${departments.length} departments`);
    console.log(`   - ${employees.length} employees`);
    console.log(`   - ${attendanceRecords.length} attendance records`);
    console.log(`   - ${leaveRequests.length} leave requests`);

    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

// Run the seed function
connectDB().then(() => {
  seedData();
});