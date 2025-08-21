const { formatResponse, logger, uuid, axios, validateRequired } = require('common-utils');

exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body || '{}');
    
    validateRequired(body, ['webhookUrl', 'message']);
    
    const notificationId = uuid.v4();
    
    logger.info('Sending HTTP notification using centralized axios', { 
      notificationId,
      webhookUrl: body.webhookUrl.replace(/\/\/.*@/, '//***:***@') // Hide credentials in logs
    });

    // Use centralized axios instance to send webhook notification
    const payload = {
      id: notificationId,
      message: body.message,
      timestamp: new Date().toISOString(),
      source: 'notification-service'
    };

    try {
      // This demonstrates using the centralized axios module
      const response = await axios.post(body.webhookUrl, payload, {
        timeout: 10000 // Override default timeout if needed
      });
      
      logger.info('HTTP notification sent successfully', { 
        notificationId,
        status: response.status,
        responseTime: response.config.timeout 
      });

      return formatResponse(200, {
        success: true,
        data: {
          notificationId,
          status: 'sent',
          httpStatus: response.status,
          message: 'Notification sent using centralized axios module'
        }
      });
      
    } catch (httpError) {
      logger.error('HTTP notification failed', { 
        notificationId,
        error: httpError.message,
        status: httpError.response?.status 
      });
      
      return formatResponse(200, {
        success: false,
        data: {
          notificationId,
          status: 'failed',
          error: 'Webhook delivery failed',
          message: 'Error occurred using centralized axios module'
        }
      });
    }

  } catch (error) {
    logger.error('Error processing HTTP notification', error);
    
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