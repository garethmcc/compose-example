const { 
  formatResponse, 
  logger, 
  uuid, 
  moment, 
  _, 
  CryptoJS 
} = require('common-utils');

exports.handler = async (event) => {
  try {
    const healthCheckId = uuid.v4();
    const timestamp = moment().format('YYYY-MM-DD HH:mm:ss');
    
    logger.info('Health check started', { healthCheckId, timestamp });

    // Simulate various health checks using centralized modules
    const checks = [
      {
        name: 'database',
        status: 'healthy',
        responseTime: _.random(10, 50),
        lastCheck: moment().subtract(_.random(1, 5), 'minutes').toISOString()
      },
      {
        name: 'cache',
        status: 'healthy', 
        responseTime: _.random(5, 25),
        lastCheck: moment().subtract(_.random(1, 3), 'minutes').toISOString()
      },
      {
        name: 'external_api',
        status: _.sample(['healthy', 'degraded']),
        responseTime: _.random(50, 200),
        lastCheck: moment().subtract(_.random(1, 10), 'seconds').toISOString()
      }
    ];

    // Generate health score using lodash utilities
    const healthyCount = _.filter(checks, { status: 'healthy' }).length;
    const totalChecks = checks.length;
    const healthScore = Math.round((healthyCount / totalChecks) * 100);
    
    // Create checksum using centralized crypto
    const checksumData = JSON.stringify(_.sortBy(checks, 'name'));
    const checksum = CryptoJS.MD5(checksumData).toString();

    const healthReport = {
      healthCheckId,
      timestamp,
      overallStatus: healthScore >= 100 ? 'healthy' : healthScore >= 75 ? 'degraded' : 'unhealthy',
      healthScore,
      checks: _.sortBy(checks, 'responseTime'),
      checksum,
      generatedBy: 'health-check-service (independent)',
      centralizedModulesUsed: ['uuid', 'moment', 'lodash', 'crypto-js']
    };

    logger.info('Health check completed', { 
      healthCheckId, 
      overallStatus: healthReport.overallStatus,
      healthScore,
      modulesUsed: healthReport.centralizedModulesUsed.length
    });

    return formatResponse(200, {
      success: true,
      data: healthReport
    });
    
  } catch (error) {
    logger.error('Health check failed', error);
    
    return formatResponse(500, {
      success: false,
      error: 'Health check system error',
      timestamp: moment().toISOString()
    });
  }
};