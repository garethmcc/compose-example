const { formatResponse, validateRequired, generateId, logger, moment } = require('common-utils');

exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body || '{}');
    
    validateRequired(body, ['userId', 'eventType']);
    
    const eventId = generateId();
    const timestamp = moment().toISOString();
    
    logger.info('Tracking analytics event', { 
      eventId, 
      userId: body.userId,
      eventType: body.eventType 
    });

    // Demo analytics tracking - in real app would save to DynamoDB
    const analyticsEvent = {
      id: eventId,
      userId: body.userId,
      eventType: body.eventType,
      properties: body.properties || {},
      timestamp,
      sessionId: body.sessionId || generateId()
    };

    logger.info('Analytics event tracked successfully', { eventId });

    return formatResponse(200, {
      success: true,
      data: analyticsEvent
    });
  } catch (error) {
    logger.error('Error tracking analytics event', error);
    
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