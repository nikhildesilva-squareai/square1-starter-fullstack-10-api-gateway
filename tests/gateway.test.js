const { rateLimit } = require('../gateway/src/middleware/rateLimit');
const { authenticate } = require('../gateway/src/middleware/auth');
const { resolveService } = require('../gateway/src/proxy');

describe('API Gateway', () => {
  test('rate limiter returns 429 after exceeding the limit', async () => {
    const middleware = rateLimit({ windowMs: 60000, max: 2 });

    const req = { ip: '127.0.0.1' };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
      set: jest.fn().mockReturnThis(),
    };
    const next = jest.fn();

    // Simulate 3 requests — the 3rd should be rejected
    await middleware(req, res, next);
    await middleware(req, res, next);
    await middleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(429);
  });

  test('auth middleware rejects an invalid JWT', async () => {
    const req = {
      headers: { authorization: 'Bearer invalid.token.here' },
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    const next = jest.fn();

    authenticate(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  test('proxy resolves the correct service URL for a path', () => {
    const url = resolveService('/api/users/123');

    expect(typeof url).toBe('string');
    expect(url).toContain('4001');
  });
});
