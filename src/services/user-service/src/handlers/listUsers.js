const { formatResponse, logger, moment } = require('common-utils');

exports.handler = async (event) => {
  try {
    logger.info('Listing users');

    // Demo response - in real app would query DynamoDB
    const users = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        createdAt: moment().subtract(5, 'days').toISOString()
      },
      {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        createdAt: moment().subtract(2, 'days').toISOString()
      }
    ];

    logger.info('Users listed successfully', { count: users.length });

    return formatResponse(200, {
      success: true,
      data: users,
      count: users.length
    });
  } catch (error) {
    logger.error('Error listing users', error);
    
    return formatResponse(500, {
      success: false,
      error: 'Internal server error'
    });
  }
};