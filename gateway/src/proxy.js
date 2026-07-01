// TODO: const { createProxyMiddleware } = require('http-proxy-middleware');

/**
 * Service registry mapping route prefixes to upstream URLs.
 */
const serviceRegistry = {
  '/api/users': process.env.USER_SERVICE_URL || 'http://localhost:4001',
  '/api/orders': process.env.ORDER_SERVICE_URL || 'http://localhost:4002',
};

/**
 * Route a request to the correct upstream service.
 *
 * @param {string} path - The incoming request path
 * @returns {string|null} The upstream service URL, or null if no match
 */
function resolveService(path) {
  // TODO: implement service resolution from the registry
  // Match the longest prefix in serviceRegistry
  throw new Error('TODO: implement');
}

/**
 * Proxy an incoming request to the matched upstream service.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function proxyRequest(req, res, next) {
  // TODO: implement request proxying
  // 1. Resolve the target service URL
  // 2. Forward the request (with headers) to the upstream
  // 3. Pipe the response back to the client
  throw new Error('TODO: implement');
}

module.exports = { resolveService, proxyRequest, serviceRegistry };
