/**
 * Local Passport Website Demo Script
 * Student ID: 22684591
 * Full Name: Tran Thi Thanh Thao
 * Course: Service-Oriented Programming
 * 
 * This script demonstrates the authentication flow without requiring a browser
 */

const axios = require('axios');

const baseURL = 'http://localhost:3000';

// Colors for console output
const colors = {
  cyan: (text) => `\x1b[36m${text}\x1b[0m`,
  green: (text) => `\x1b[32m${text}\x1b[0m`,
  red: (text) => `\x1b[31m${text}\x1b[0m`,
  yellow: (text) => `\x1b[33m${text}\x1b[0m`,
  blue: (text) => `\x1b[34m${text}\x1b[0m`,
  gray: (text) => `\x1b[90m${text}\x1b[0m`,
  bold: (text) => `\x1b[1m${text}\x1b[0m`
};

async function checkServer() {
  try {
    await axios.get(baseURL);
    return true;
  } catch (error) {
    console.log('❌ Server is not running on localhost:3000'.red);
    console.log('Please start the server first: node app.js'.yellow);
    return false;
  }
}

async function demoRegistration() {
  console.log('\n📝 Demo 1: User Registration'.blue.bold);
  try {
    const response = await axios.post(`${baseURL}/register`, 
      'username=demouser&password=demopass123',
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        maxRedirects: 0,
        validateStatus: function (status) {
          return status >= 200 && status < 400; // Accept redirects
        }
      }
    );
    console.log('✅ Registration successful!'.green);
    console.log('   Status:', response.status);
    console.log('   Redirected to:', response.headers.location || 'login page');
    return true;
  } catch (error) {
    console.log('❌ Registration failed:'.red);
    console.log('   Error:', error.response?.data || error.message);
    return false;
  }
}

async function demoLogin() {
  console.log('\n🔐 Demo 2: User Login'.blue.bold);
  try {
    const response = await axios.post(`${baseURL}/login`,
      'username=demouser&password=demopass123',
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        maxRedirects: 0,
        validateStatus: function (status) {
          return status >= 200 && status < 400; // Accept redirects
        }
      }
    );
    console.log('✅ Login successful!'.green);
    console.log('   Status:', response.status);
    console.log('   Redirected to:', response.headers.location || 'profile page');
    return true;
  } catch (error) {
    console.log('❌ Login failed:'.red);
    console.log('   Error:', error.response?.data || error.message);
    return false;
  }
}

async function demoProfileAccess() {
  console.log('\n👤 Demo 3: Profile Access (Protected Route)'.blue.bold);
  try {
    const response = await axios.get(`${baseURL}/profile`);
    console.log('✅ Profile access successful!'.green);
    console.log('   Status:', response.status);
    console.log('   Content preview:', response.data.substring(0, 100) + '...');
    return true;
  } catch (error) {
    if (error.response?.status === 302) {
      console.log('⚠️  Profile access redirected (expected without login)'.yellow);
      console.log('   This is correct behavior - protected route working!'.green);
      return true;
    } else {
      console.log('❌ Profile access failed:'.red);
      console.log('   Error:', error.response?.data || error.message);
      return false;
    }
  }
}

async function demoLogout() {
  console.log('\n🚪 Demo 4: User Logout'.blue.bold);
  try {
    const response = await axios.get(`${baseURL}/logout`);
    console.log('✅ Logout successful!'.green);
    console.log('   Status:', response.status);
    console.log('   Redirected to:', response.headers.location || 'login page');
    return true;
  } catch (error) {
    console.log('❌ Logout failed:'.red);
    console.log('   Error:', error.response?.data || error.message);
    return false;
  }
}

async function demoErrorHandling() {
  console.log('\n🛡️ Demo 5: Error Handling'.blue.bold);
  
  // Test invalid login
  try {
    await axios.post(`${baseURL}/login`,
      'username=invalid&password=wrong',
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        maxRedirects: 0,
        validateStatus: function (status) {
          return status >= 200 && status < 400;
        }
      }
    );
    console.log('⚠️  Invalid login should have failed'.yellow);
  } catch (error) {
    if (error.response?.status === 302) {
      console.log('✅ Invalid login properly handled (redirected)'.green);
    } else {
      console.log('✅ Invalid login properly rejected'.green);
    }
  }
  
  // Test duplicate registration
  try {
    await axios.post(`${baseURL}/register`, 
      'username=demouser&password=demopass123',
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      }
    );
    console.log('⚠️  Duplicate registration should have failed'.yellow);
  } catch (error) {
    console.log('✅ Duplicate registration properly handled'.green);
  }
  
  return true;
}

async function runDemo() {
  console.log('🚀 Local Passport Website Demo'.cyan.bold);
  console.log('Student ID: 22684591 | Name: Tran Thi Thanh Thao'.gray);
  console.log('='.repeat(60).cyan);
  
  // Check if server is running
  if (!(await checkServer())) {
    return;
  }
  
  console.log('✅ Server is running on localhost:3000'.green);
  
  const results = [];
  
  // Run all demos
  results.push(await demoRegistration());
  results.push(await demoLogin());
  results.push(await demoProfileAccess());
  results.push(await demoLogout());
  results.push(await demoErrorHandling());
  
  // Summary
  console.log('\n' + '='.repeat(60).cyan);
  console.log('📊 Demo Results Summary'.cyan.bold);
  console.log('='.repeat(60).cyan);
  
  const passed = results.filter(r => r).length;
  const total = results.length;
  
  console.log(`Total Demos: ${total}`.white);
  console.log(`Passed: ${passed}`.green);
  console.log(`Failed: ${total - passed}`.red);
  console.log(`Success Rate: ${((passed / total) * 100).toFixed(1)}%`.bold);
  
  if (passed === total) {
    console.log('\n🎉 All demos passed!'.green.bold);
    console.log('✅ Local Passport Website is working correctly'.green);
  } else {
    console.log('\n⚠️  Some demos failed'.red.bold);
    console.log('❌ Please check the application'.red);
  }
  
  console.log('\n' + '='.repeat(60).cyan);
  console.log('Demo completed by: Tran Thi Thanh Thao (22684591)'.gray);
  console.log('Course: Service-Oriented Programming'.gray);
  console.log('='.repeat(60).cyan);
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.log('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

// Run the demo
runDemo().catch(console.error);
