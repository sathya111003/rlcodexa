const LOG_STYLES = {
  info: 'color: #10b981; font-weight: bold;',
  error: 'color: #ef4444; font-weight: bold;',
  warn: 'color: #f59e0b; font-weight: bold;',
  debug: 'color: #06b6d4; font-weight: bold;',
  request: 'color: #8b5cf6; font-weight: bold;',
  gray: 'color: #6b7280; font-size: 11px;',
};

function sanitize(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  const clone = Array.isArray(obj) ? [...obj] : { ...obj };
  if (clone.password) clone.password = '***REDACTED***';
  if (clone.token) clone.token = '***REDACTED***';
  return clone;
}

const logger = {
  info(action, data = {}) {
    console.log(
      `%c[INFO]%c ${action}`,
      LOG_STYLES.info,
      'color: inherit;'
    );
    if (Object.keys(data).length) {
      console.log(`%c${JSON.stringify(sanitize(data), null, 2)}`, LOG_STYLES.gray);
    }
  },

  error(action, data = {}) {
    console.error(
      `%c[ERROR]%c ${action}`,
      LOG_STYLES.error,
      'color: inherit;'
    );
    if (Object.keys(data).length) {
      console.error(`%c${JSON.stringify(sanitize(data), null, 2)}`, LOG_STYLES.gray);
    }
  },

  warn(action, data = {}) {
    console.warn(
      `%c[WARN]%c ${action}`,
      LOG_STYLES.warn,
      'color: inherit;'
    );
    if (Object.keys(data).length) {
      console.warn(`%c${JSON.stringify(sanitize(data), null, 2)}`, LOG_STYLES.gray);
    }
  },

  debug(action, data = {}) {
    console.log(
      `%c[DEBUG]%c ${action}`,
      LOG_STYLES.debug,
      'color: inherit;'
    );
    if (Object.keys(data).length) {
      console.log(`%c${JSON.stringify(sanitize(data), null, 2)}`, LOG_STYLES.gray);
    }
  },
};

export default logger;
