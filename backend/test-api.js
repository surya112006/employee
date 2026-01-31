// Simple test script to check API endpoints
import fetch from 'node-fetch';

const testAPI = async () => {
  try {
    console.log('Testing API endpoints...');

    // Test health endpoint
    const healthResponse = await fetch('http://localhost:5000/api/health');
    const healthData = await healthResponse.json();
    console.log('Health check:', healthData);

    // Test employees endpoint
    const employeesResponse = await fetch('http://localhost:5000/api/employees/all');
    const employeesData = await employeesResponse.json();
    console.log('Employees count:', employeesData.success ? employeesData.data.length : 'Error');

    // Test departments endpoint
    const departmentsResponse = await fetch('http://localhost:5000/api/departments/all');
    const departmentsData = await departmentsResponse.json();
    console.log('Departments count:', departmentsData.success ? departmentsData.data.length : 'Error');

  } catch (error) {
    console.error('API test failed:', error.message);
  }
};

testAPI();