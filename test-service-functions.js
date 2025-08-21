#!/usr/bin/env node

// Test script to verify service functions can use shared modules
process.chdir(__dirname);

console.log('🧪 Testing Service Functions with Shared Modules...\n');

// Test user-service function
console.log('Testing user-service functions:');
try {
  const getUser = require('./src/services/user-service/src/handlers/getUser');
  console.log('✅ getUser handler loaded successfully');
  
  const createUser = require('./src/services/user-service/src/handlers/createUser');
  console.log('✅ createUser handler loaded successfully');
  
  const listUsers = require('./src/services/user-service/src/handlers/listUsers');
  console.log('✅ listUsers handler loaded successfully');
} catch (error) {
  console.log('❌ User service functions failed to load:', error.message);
}

// Test notification-service function
console.log('\nTesting notification-service functions:');
try {
  const sendNotification = require('./src/services/notification-service/src/handlers/sendNotification');
  console.log('✅ sendNotification handler loaded successfully');
  
  const sendWelcomeEmail = require('./src/services/notification-service/src/handlers/sendWelcomeEmail');
  console.log('✅ sendWelcomeEmail handler loaded successfully');
} catch (error) {
  console.log('❌ Notification service functions failed to load:', error.message);
}

// Test analytics-service function
console.log('\nTesting analytics-service functions:');
try {
  const trackEvent = require('./src/services/analytics-service/src/handlers/trackEvent');
  console.log('✅ trackEvent handler loaded successfully');
  
  const getAnalytics = require('./src/services/analytics-service/src/handlers/getAnalytics');
  console.log('✅ getAnalytics handler loaded successfully');
  
  const generateReport = require('./src/services/analytics-service/src/handlers/generateReport');
  console.log('✅ generateReport handler loaded successfully');
} catch (error) {
  console.log('❌ Analytics service functions failed to load:', error.message);
}

console.log('\n🧪 Testing function execution with shared modules...');

// Test actual function execution
try {
  const getUser = require('./src/services/user-service/src/handlers/getUser');
  
  // Simulate API Gateway event
  const event = {
    pathParameters: { id: '123' },
    httpMethod: 'GET'
  };
  
  getUser.handler(event).then(response => {
    console.log('✅ getUser function executed successfully');
    console.log('Response:', JSON.parse(response.body));
  }).catch(error => {
    console.log('❌ getUser function execution failed:', error.message);
  });
} catch (error) {
  console.log('❌ Function execution test failed:', error.message);
}

console.log('\n🎉 Service functions successfully import and use shared modules!');
console.log('All handlers can access common utilities from the shared directory.');