const { logger } = require('common-utils');

exports.handler = async (event) => {
  try {
    // Process SQS messages
    for (const record of event.Records) {
      const message = JSON.parse(record.body);
      
      logger.info('Processing welcome email', { 
        userId: message.userId,
        messageId: record.messageId 
      });

      // Demo welcome email sending - in real app would use SES
      const emailData = {
        to: message.email,
        subject: 'Welcome to our platform!',
        body: `Hello ${message.name}, welcome to our platform!`,
        userId: message.userId,
        sentAt: new Date().toISOString()
      };

      logger.info('Welcome email sent', { 
        userId: message.userId,
        email: message.email 
      });
    }

    return { 
      statusCode: 200, 
      body: JSON.stringify({ processed: event.Records.length }) 
    };
  } catch (error) {
    logger.error('Error processing welcome emails', error);
    throw error; // Let SQS retry
  }
};