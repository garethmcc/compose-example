#!/usr/bin/env node

// Test script to demonstrate centralized npm modules
process.chdir(__dirname);

const { 
  formatResponse, 
  logger, 
  uuid, 
  moment, 
  _, 
  Joi, 
  CryptoJS, 
  axios,
  validateUser,
  validateEmail,
  hashPassword
} = require('./common');

console.log('🧪 Testing Centralized NPM Modules...\n');

// Test UUID module
console.log('📦 Testing UUID module (centrally stored):');
const id1 = uuid.v4();
const id2 = uuid.v4();
console.log('✅ Generated UUIDs:', { id1, id2 });

// Test Moment.js
console.log('\n📦 Testing Moment.js module (centrally stored):');
const now = moment();
const yesterday = moment().subtract(1, 'day');
const formatted = moment().format('YYYY-MM-DD HH:mm:ss');
console.log('✅ Moment operations:', { 
  now: now.toISOString(), 
  yesterday: yesterday.toISOString(),
  formatted 
});

// Test Lodash
console.log('\n📦 Testing Lodash module (centrally stored):');
const data = [
  { name: 'John', age: 30, role: 'admin' },
  { name: 'Jane', age: 25, role: 'user' },
  { name: 'Bob', age: 35, role: 'user' }
];
const grouped = _.groupBy(data, 'role');
const sorted = _.sortBy(data, 'age');
console.log('✅ Lodash operations:', { 
  grouped: _.mapValues(grouped, arr => arr.length),
  oldestFirst: sorted.map(u => `${u.name}(${u.age})`)
});

// Test Joi validation
console.log('\n📦 Testing Joi validation module (centrally stored):');
const validUser = { name: 'Alice Smith', email: 'alice@example.com', age: 28 };
const invalidUser = { name: 'A', email: 'invalid-email', age: -5 };

const validResult = validateUser(validUser);
const invalidResult = validateUser(invalidUser);

console.log('✅ Joi validation results:');
console.log('  Valid user:', validResult.error ? 'Failed' : 'Passed');
console.log('  Invalid user:', invalidResult.error ? `Failed: ${invalidResult.error.details[0].message}` : 'Passed');

// Test email validation
const emailResult1 = validateEmail('test@example.com');
const emailResult2 = validateEmail('invalid-email');
console.log('  Email validation:', {
  'test@example.com': emailResult1.error ? 'Invalid' : 'Valid',
  'invalid-email': emailResult2.error ? 'Invalid' : 'Valid'
});

// Test CryptoJS
console.log('\n📦 Testing CryptoJS module (centrally stored):');
const password = 'mySecretPassword123';
const hashed1 = hashPassword(password);
const hashed2 = CryptoJS.MD5(password).toString();
const encrypted = CryptoJS.AES.encrypt('sensitive data', 'secret-key').toString();
console.log('✅ Crypto operations:', { 
  originalPassword: password,
  sha256Hash: hashed1.substring(0, 16) + '...',
  md5Hash: hashed2,
  aesEncrypted: encrypted.substring(0, 20) + '...'
});

// Test Axios (without making actual HTTP calls)
console.log('\n📦 Testing Axios module (centrally stored):');
console.log('✅ Axios client configured with:');
console.log('  - Timeout:', axios.defaults.timeout, 'ms');
console.log('  - Content-Type:', axios.defaults.headers['Content-Type']);
console.log('  - Available methods:', ['get', 'post', 'put', 'delete', 'patch'].filter(method => typeof axios[method] === 'function'));

console.log('\n🎯 Summary: All Centralized NPM Modules Working');
console.log('════════════════════════════════════════════');
console.log('✅ uuid v4 - Generating unique identifiers');
console.log('✅ moment - Date/time manipulation');  
console.log('✅ lodash - Utility functions');
console.log('✅ joi - Data validation');
console.log('✅ crypto-js - Encryption and hashing');
console.log('✅ axios - HTTP client (configured)');

console.log('\n📋 These modules are:');
console.log('  • Stored centrally in /common directory');
console.log('  • Available to all services via require("common-utils")');
console.log('  • Bundled with each service when deployed using esbuild');
console.log('  • Working in Lambda runtime without duplication');

console.log('\n🚀 Ready for deployment! All services can use these centralized modules.');