const { formatResponse, logger, moment, _ } = require('common-utils');

exports.handler = async (event) => {
  try {
    const { userId } = event.pathParameters || {};
    
    logger.info('Getting analytics for user', { userId });

    // Demo analytics data - in real app would query DynamoDB
    const analyticsData = {
      userId,
      summary: {
        totalEvents: 45,
        uniqueSessions: 8,
        lastActive: moment().subtract(2, 'hours').toISOString(),
        topEvents: [
          { eventType: 'page_view', count: 20 },
          { eventType: 'button_click', count: 15 },
          { eventType: 'form_submit', count: 10 }
        ]
      },
      recentEvents: [
        {
          eventType: 'page_view',
          timestamp: moment().subtract(1, 'hour').toISOString(),
          properties: { page: '/dashboard' }
        },
        {
          eventType: 'button_click',
          timestamp: moment().subtract(2, 'hours').toISOString(),
          properties: { button: 'save' }
        }
      ]
    };

    logger.info('Analytics retrieved successfully', { 
      userId, 
      totalEvents: analyticsData.summary.totalEvents 
    });

    return formatResponse(200, {
      success: true,
      data: analyticsData
    });
  } catch (error) {
    logger.error('Error getting analytics', error);
    
    return formatResponse(500, {
      success: false,
      error: 'Internal server error'
    });
  }
};