// TODO: Import and configure ioredis

/**
 * Redis-based sliding-window rate limiter middleware.
 *
 * @param {object} options
 * @param {number} options.windowMs  - Time window in milliseconds (default: 60000)
 * @param {number} options.max       - Max requests per window (default: 100)
 * @returns {Function} Express middleware
 */
function rateLimit(options = {}) {
  const windowMs = options.windowMs || 60000;
  const max = options.max || 100;

  return async function rateLimitMiddleware(req, res, next) {
    // TODO: implement Redis sliding-window rate limiter
    // 1. Derive a key from the client IP (or API key)
    // 2. Use Redis INCR + EXPIRE (or sorted sets) to count requests
    // 3. If count > max, respond 429 with Retry-After header
    // 4. Otherwise call next()
    throw new Error('TODO: implement');
  };
}

module.exports = { rateLimit };
