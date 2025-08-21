const { formatResponse, logger } = require('common-utils');

exports.handler = async (event) => {
  try {
    const { id } = event.pathParameters || {};
    
    logger.info('Getting user', { userId: id });

    // Demo response - in real app would query DynamoDB
    const user = {
      id,
      name: `User ${id}`,
      email: `user${id}@example.com`,
      createdAt: new Date().toISOString()
    };

    logger.info('User retrieved successfully', { userId: id });

    return formatResponse(200, {
      success: true,
      data: user
    });
  } catch (error) {
    logger.error('Error getting user', error);
    
    return formatResponse(500, {
      success: false,
      error: 'Internal server error'
    });
  }
};