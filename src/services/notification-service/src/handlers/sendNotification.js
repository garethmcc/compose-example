const { formatResponse, validateRequired, generateId, logger } = require('common-utils');

exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body || '{}');
    
    validateRequired(body, ['userId', 'message', 'type']);
    
    const notificationId = generateId();
    
    logger.info('Sending notification', { 
      notificationId, 
      userId: body.userId,
      type: body.type 
    });

    // Demo notification sending - in real app would integrate with SNS, SES, etc.
    const notification = {
      id: notificationId,
      userId: body.userId,
      type: body.type,
      message: body.message,
      status: 'sent',
      sentAt: new Date().toISOString()
    };

    logger.info('Notification sent successfully', { notificationId });

    return formatResponse(200, {
      success: true,
      data: notification
    });
  } catch (error) {
    logger.error('Error sending notification', error);
    
    if (error.message.includes('Missing required fields')) {
      return formatResponse(400, {
        success: false,
        error: error.message
      });
    }
    
    return formatResponse(500, {
      success: false,
      error: 'Internal server error'
    });
  }
};