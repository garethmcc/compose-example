const { formatResponse, generateId, validateRequired, logger, uuid, Joi, validateUser, hashPassword } = require('common-utils');

exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body || '{}');
    
    // Use centralized Joi validation instead of basic validation
    const { error, value } = validateUser(body);
    if (error) {
      logger.error('Validation failed', { error: error.details });
      return formatResponse(400, {
        success: false,
        error: `Validation error: ${error.details[0].message}`
      });
    }
    
    // Use centralized UUID module (demonstrating direct access)
    const userId = uuid.v4();
    
    // Hash password if provided (using centralized crypto)
    let hashedPassword = null;
    if (body.password) {
      hashedPassword = hashPassword(body.password);
    }
    
    logger.info('Creating user with centralized modules', { 
      userId, 
      email: value.email,
      hasPassword: !!hashedPassword 
    });

    // Demo response - in real app would save to DynamoDB
    const user = {
      id: userId,
      name: value.name,
      email: value.email,
      age: value.age,
      hasPassword: !!hashedPassword,
      createdAt: new Date().toISOString()
    };

    logger.info('User created successfully using centralized npm modules', { userId });

    return formatResponse(201, {
      success: true,
      data: user,
      message: 'User created using centralized uuid, Joi validation, and crypto modules'
    });
  } catch (error) {
    logger.error('Error creating user', error);
    
    return formatResponse(500, {
      success: false,
      error: 'Internal server error'
    });
  }
};