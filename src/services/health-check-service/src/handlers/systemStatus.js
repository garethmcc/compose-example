const { 
  formatResponse, 
  logger, 
  uuid, 
  moment, 
  _, 
  Joi,
  validateRequired 
} = require('common-utils');

exports.handler = async (event) => {
  try {
    const statusId = uuid.v4();
    const currentTime = moment();
    
    logger.info('System status check initiated', { statusId });

    // Generate system metrics using centralized modules
    const uptime = {
      days: _.random(30, 365),
      hours: _.random(0, 23), 
      minutes: _.random(0, 59)
    };

    const metrics = {
      cpu: {
        usage: _.round(_.random(10.5, 85.7), 1),
        cores: _.random(2, 16)
      },
      memory: {
        used: _.round(_.random(1.2, 7.8), 1),
        total: 8.0,
        percentage: function() { return _.round((this.used / this.total) * 100, 1); }
      },
      disk: {
        used: _.round(_.random(45.2, 120.8), 1),
        total: 250.0,
        percentage: function() { return _.round((this.used / this.total) * 100, 1); }
      }
    };

    // Calculate memory and disk percentages
    metrics.memory.percentage = metrics.memory.percentage();
    metrics.disk.percentage = metrics.disk.percentage();

    // Generate service status using lodash grouping
    const services = [
      { name: 'web-server', status: 'running', port: 80 },
      { name: 'database', status: 'running', port: 5432 },
      { name: 'cache', status: _.sample(['running', 'stopped']), port: 6379 },
      { name: 'queue', status: 'running', port: 5672 }
    ];

    const servicesByStatus = _.groupBy(services, 'status');
    const runningCount = servicesByStatus.running?.length || 0;
    const totalServices = services.length;

    // Time calculations using moment
    const systemStartTime = moment().subtract(uptime.days, 'days')
      .subtract(uptime.hours, 'hours')
      .subtract(uptime.minutes, 'minutes');

    const nextMaintenance = moment().add(_.random(5, 20), 'days').startOf('day');

    const systemStatus = {
      statusId,
      timestamp: currentTime.format('YYYY-MM-DD HH:mm:ss'),
      uptime: {
        ...uptime,
        startTime: systemStartTime.toISOString(),
        totalHours: _.round(currentTime.diff(systemStartTime, 'hours', true), 1)
      },
      metrics,
      services: {
        total: totalServices,
        running: runningCount,
        stopped: totalServices - runningCount,
        details: _.sortBy(services, 'name'),
        healthPercentage: _.round((runningCount / totalServices) * 100, 1)
      },
      maintenance: {
        nextScheduled: nextMaintenance.format('YYYY-MM-DD'),
        daysUntil: nextMaintenance.diff(currentTime, 'days')
      },
      generatedBy: 'health-check-service (independent service)',
      centralizedModulesUsed: ['uuid', 'moment', 'lodash', 'joi']
    };

    logger.info('System status generated', { 
      statusId,
      servicesRunning: runningCount,
      totalServices,
      uptimeHours: systemStatus.uptime.totalHours
    });

    return formatResponse(200, {
      success: true,
      data: systemStatus
    });

  } catch (error) {
    logger.error('System status check failed', error);
    
    return formatResponse(500, {
      success: false,
      error: 'System status check error',
      timestamp: moment().toISOString()
    });
  }
};