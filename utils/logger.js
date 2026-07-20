const COLORS = {
  RESET: '\x1b[0m',
  RED: '\x1b[31m',
  GREEN: '\x1b[32m',
  YELLOW: '\x1b[33m',
  BLUE: '\x1b[34m',
  CYAN: '\x1b[36m',
  MAGENTA: '\x1b[35m',
  GRAY: '\x1b[90m',
};

const LEVEL_COLORS = {
  INFO: COLORS.GREEN,
  ERROR: COLORS.RED,
  WARN: COLORS.YELLOW,
  DEBUG: COLORS.CYAN,
  REQUEST: COLORS.MAGENTA,
};

function timestamp() {
  return new Date().toISOString();
}

function sanitize(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  const clone = { ...obj };
  if (clone.password) clone.password = '***REDACTED***';
  if (clone.token) clone.token = '***REDACTED***';
  return clone;
}

function jsonStringify(data) {
  try {
    return JSON.stringify(sanitize(data), null, 2);
  } catch {
    return String(data);
  }
}

const logger = {
  info(action, data = {}) {
    const entry = { timestamp: timestamp(), level: 'INFO', action, data };
    console.log(`${LEVEL_COLORS.INFO}[INFO]${COLORS.RESET} ${action}`);
    console.log(`  ${COLORS.GRAY}${jsonStringify(data)}${COLORS.RESET}`);
    return entry;
  },

  error(action, data = {}) {
    const entry = { timestamp: timestamp(), level: 'ERROR', action, data };
    console.error(`${LEVEL_COLORS.ERROR}[ERROR]${COLORS.RESET} ${action}`);
    console.error(`  ${COLORS.GRAY}${jsonStringify(data)}${COLORS.RESET}`);
    return entry;
  },

  warn(action, data = {}) {
    const entry = { timestamp: timestamp(), level: 'WARN', action, data };
    console.warn(`${LEVEL_COLORS.WARN}[WARN]${COLORS.RESET} ${action}`);
    console.warn(`  ${COLORS.GRAY}${jsonStringify(data)}${COLORS.RESET}`);
    return entry;
  },

  debug(action, data = {}) {
    const entry = { timestamp: timestamp(), level: 'DEBUG', action, data };
    console.log(`${LEVEL_COLORS.DEBUG}[DEBUG]${COLORS.RESET} ${action}`);
    console.log(`  ${COLORS.GRAY}${jsonStringify(data)}${COLORS.RESET}`);
    return entry;
  },

  request(req, res, next) {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      const entry = {
        timestamp: timestamp(),
        level: 'REQUEST',
        method: req.method,
        url: req.originalUrl,
        status: res.statusCode,
        duration: `${duration}ms`,
        query: Object.keys(req.query).length ? req.query : undefined,
        body: (req.method === 'POST' || req.method === 'PUT') && req.body
          ? sanitize(req.body) : undefined,
      };
      const color = res.statusCode >= 400 ? COLORS.RED : COLORS.MAGENTA;
      console.log(`${color}[REQUEST]${COLORS.RESET} ${req.method} ${req.originalUrl} → ${res.statusCode} (${duration}ms)`);
      console.log(`  ${COLORS.GRAY}${JSON.stringify(entry, null, 2)}${COLORS.RESET}`);
    });
    next();
  },
};

module.exports = logger;
