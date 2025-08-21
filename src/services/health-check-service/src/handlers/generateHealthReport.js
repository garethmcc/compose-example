const { 
  formatResponse, 
  logger, 
  uuid, 
  moment, 
  _, 
  CryptoJS,
  axios
} = require('common-utils');

exports.handler = async (event) => {
  try {
    const reportId = uuid.v4();
    const reportTime = moment();
    
    logger.info('Health report generation started', { reportId });

    // Generate comprehensive health data using all centralized modules
    const timeRanges = {
      lastHour: moment().subtract(1, 'hour'),
      last24Hours: moment().subtract(24, 'hours'),
      lastWeek: moment().subtract(7, 'days'),
      lastMonth: moment().subtract(30, 'days')
    };

    // Simulate health metrics over time using lodash and moment
    const generateMetricHistory = (days) => {
      return _.times(days, (i) => ({
        date: moment().subtract(i, 'days').format('YYYY-MM-DD'),
        availability: _.round(_.random(95.5, 99.9), 2),
        avgResponseTime: _.random(50, 150),
        errorRate: _.round(_.random(0.1, 2.0), 2),
        requests: _.random(10000, 50000)
      }));
    };

    const metrics = {
      availability: {
        current: _.round(_.random(98.5, 99.9), 2),
        target: 99.9,
        history: generateMetricHistory(30)
      },
      performance: {
        avgResponseTime: _.random(45, 95),
        p95ResponseTime: _.random(150, 250),
        p99ResponseTime: _.random(300, 500),
        trend: _.sample(['improving', 'stable', 'degrading'])
      },
      errors: {
        rate: _.round(_.random(0.1, 1.5), 2),
        totalToday: _.random(10, 100),
        mostCommon: ['TimeoutError', 'ValidationError', 'NetworkError']
      }
    };

    // Calculate trends using lodash utilities
    const recentAvailability = _.takeRight(metrics.availability.history, 7);
    const avgRecentAvailability = _.round(_.meanBy(recentAvailability, 'availability'), 2);
    const availabilityTrend = avgRecentAvailability >= 99.0 ? 'excellent' : 
                             avgRecentAvailability >= 97.0 ? 'good' : 'needs_attention';

    // Generate alert summary
    const alerts = _.shuffle([
      { level: 'warning', message: 'High memory usage detected', timestamp: moment().subtract(_.random(10, 120), 'minutes').toISOString() },
      { level: 'info', message: 'Scheduled maintenance completed', timestamp: moment().subtract(_.random(1, 24), 'hours').toISOString() },
      { level: 'critical', message: 'Database connection timeout', timestamp: moment().subtract(_.random(1, 5), 'minutes').toISOString() }
    ]).slice(0, _.random(1, 3));

    // Create comprehensive report
    const healthReport = {
      reportId,
      generatedAt: reportTime.format('YYYY-MM-DD HH:mm:ss'),
      period: {
        from: timeRanges.lastMonth.format('YYYY-MM-DD'),
        to: reportTime.format('YYYY-MM-DD'),
        duration: `${timeRanges.lastMonth.fromNow(true)} period`
      },
      summary: {
        overallHealth: availabilityTrend,
        availability: {
          current: metrics.availability.current + '%',
          average: avgRecentAvailability + '%',
          target: metrics.availability.target + '%',
          trend: availabilityTrend
        },
        performance: metrics.performance,
        reliability: {
          errorRate: metrics.errors.rate + '%',
          mttr: _.random(5, 30) + ' minutes',
          mtbf: _.random(50, 200) + ' hours'
        }
      },
      detailedMetrics: metrics,
      alerts: _.sortBy(alerts, alert => new Date(alert.timestamp)).reverse(),
      recommendations: [
        'Monitor memory usage trends',
        'Review error patterns for optimization opportunities',
        'Consider scaling during peak hours'
      ],
      metadata: {
        reportVersion: '2.1',
        dataPoints: _.sumBy(metrics.availability.history, 'requests'),
        generatedBy: 'health-check-service (independent)',
        reportHash: CryptoJS.SHA256(reportId + reportTime.toISOString()).toString().substring(0, 16),
        centralizedModulesUsed: ['uuid', 'moment', 'lodash', 'crypto-js', 'axios-ready']
      }
    };

    logger.info('Health report generated successfully', {
      reportId,
      overallHealth: healthReport.summary.overallHealth,
      dataPoints: healthReport.metadata.dataPoints,
      alertCount: alerts.length,
      modulesUsed: healthReport.metadata.centralizedModulesUsed.length
    });

    return formatResponse(200, {
      success: true,
      data: healthReport,
      message: 'Comprehensive health report generated using all centralized npm modules'
    });

  } catch (error) {
    logger.error('Health report generation failed', error);
    
    return formatResponse(500, {
      success: false,
      error: 'Report generation failed',
      timestamp: moment().toISOString()
    });
  }
};