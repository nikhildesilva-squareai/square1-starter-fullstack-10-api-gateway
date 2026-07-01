// TODO: const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret';

/**
 * JWT edge-authentication middleware.
 * Validates the Bearer token from the Authorization header,
 * attaches the decoded payload to req.user.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function authenticate(req, res, next) {
  // TODO: implement JWT authentication
  // 1. Extract Bearer token from Authorization header
  // 2. Verify token with JWT_SECRET
  // 3. Attach decoded payload to req.user
  // 4. On failure, respond 401 with error message
  throw new Error('TODO: implement');
}

module.exports = { authenticate };
