const _ = require('lodash');
const moment = require('moment');
const { v4: uuidv4 } = require('uuid');
const axios = require('axios');
const Joi = require('joi');
const CryptoJS = require('crypto-js');

const formatResponse = (statusCode, body, headers = {}) => {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      ...headers
    },
    body: JSON.stringify(body)
  };
};

const generateId = () => uuidv4();

const getCurrentTimestamp = () => moment().format('YYYY-MM-DD HH:mm:ss');

const validateRequired = (obj, requiredFields) => {
  const missing = requiredFields.filter(field => !_.has(obj, field));
  if (missing.length > 0) {
    throw new Error(`Missing required fields: ${missing.join(', ')}`);
  }
};

const logger = {
  info: (message, data = {}) => {
    console.log(JSON.stringify({
      level: 'info',
      message,
      timestamp: getCurrentTimestamp(),
      ...data
    }));
  },
  error: (message, error = {}) => {
    console.error(JSON.stringify({
      level: 'error',
      message,
      timestamp: getCurrentTimestamp(),
      error: error.message || error
    }));
  }
};

// Additional utility functions using the centralized npm modules
const httpClient = axios.create({
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  }
});

const hashPassword = (password) => {
  return CryptoJS.SHA256(password).toString();
};

const validateEmail = (email) => {
  const schema = Joi.string().email().required();
  return schema.validate(email);
};

const validateUser = (userData) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    age: Joi.number().integer().min(0).max(120).optional()
  });
  return schema.validate(userData);
};

module.exports = {
  // Core utilities
  formatResponse,
  generateId,
  getCurrentTimestamp,
  validateRequired,
  logger,
  
  // Centralized npm modules - available to all services
  _,           // lodash
  moment,      // moment.js for dates
  uuid: { v4: uuidv4 }, // uuid module
  axios: httpClient,    // configured axios instance
  Joi,         // validation library
  CryptoJS,    // crypto utilities
  
  // Additional utilities using centralized modules
  hashPassword,
  validateEmail,
  validateUser
};