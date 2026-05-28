const morgan = require('morgan');

/**
 * HTTP request logger middleware.
 *  - 'dev'      → concise, colourised output for local development
 *  - 'combined' → Apache-style full log for production / log aggregation
 */
const requestLogger =
  process.env.NODE_ENV === 'development'
    ? morgan('dev')
    : morgan('combined');

module.exports = requestLogger;
