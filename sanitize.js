function sanitizeText(value) {
  if (typeof value !== 'string') {
    return value;
  }
  return value
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim();
}

function sanitizeObject(obj) {
  const result = {};
  Object.keys(obj).forEach((key) => {
    result[key] = sanitizeText(obj[key]);
  });
  return result;
}

module.exports = { sanitizeText, sanitizeObject };
