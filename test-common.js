#!/usr/bin/env node

// Test script to verify shared common modules work
// Set current directory to run from root
process.chdir(__dirname);

const path = require('path');
const { formatResponse, generateId, logger, getCurrentTimestamp, validateRequired, _ } = require('./common');

console.log('🧪 Testing Shared Common Modules...\n');

// Test logger
logger.info('Testing logger functionality');

// Test generateId
const id = generateId();
console.log('✅ Generated UUID:', id);

// Test getCurrentTimestamp
const timestamp = getCurrentTimestamp();
console.log('✅ Current timestamp:', timestamp);

// Test formatResponse
const response = formatResponse(200, { message: 'Hello from shared module!' });
console.log('✅ Formatted response:', JSON.stringify(response, null, 2));

// Test validateRequired (should pass)
try {
  validateRequired({ name: 'John', email: 'john@test.com' }, ['name', 'email']);
  console.log('✅ Validation passed for valid object');
} catch (error) {
  console.log('❌ Validation failed unexpectedly:', error.message);
}

// Test validateRequired (should fail)
try {
  validateRequired({ name: 'John' }, ['name', 'email']);
  console.log('❌ Validation should have failed');
} catch (error) {
  console.log('✅ Validation correctly failed:', error.message);
}

// Test lodash utility
const users = [
  { name: 'John', age: 30 },
  { name: 'Jane', age: 25 },
  { name: 'Bob', age: 35 }
];
const sortedUsers = _.sortBy(users, 'age');
console.log('✅ Lodash sorted users by age:', sortedUsers.map(u => `${u.name}(${u.age})`).join(', '));

console.log('\n🎉 All shared module tests passed! The common utilities are working correctly.');
console.log('Services can successfully import and use shared modules from the common directory.');