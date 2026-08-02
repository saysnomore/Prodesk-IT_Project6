const { VALID_STATUSES } = require('../models/waitlist.model');

function validateCreate(req, res, next) {
  const errors = {};
  const { gameName, playerName, partySize, contactPhone, status } = req.body || {};

  if (!gameName || typeof gameName !== 'string' || gameName.trim().length === 0) {
    errors.gameName = 'gameName is required and must be a non-empty string';
  }

  if (!playerName || typeof playerName !== 'string' || playerName.trim().length === 0) {
    errors.playerName = 'playerName is required and must be a non-empty string';
  }

  if (partySize === undefined || partySize === null || !Number.isInteger(Number(partySize)) || Number(partySize) <= 0) {
    errors.partySize = 'partySize is required and must be a positive integer';
  }

  if (contactPhone !== undefined && contactPhone !== null && typeof contactPhone !== 'string') {
    errors.contactPhone = 'contactPhone must be a string';
  }

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    errors.status = `status must be one of: ${VALID_STATUSES.join(', ')}`;
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      data: null,
      message: 'Validation failed',
      errors
    });
  }

  req.body.partySize = Number(partySize);
  next();
}

function validateUpdate(req, res, next) {
  const errors = {};
  const { gameName, playerName, partySize, contactPhone, status } = req.body || {};

  if (gameName !== undefined && (typeof gameName !== 'string' || gameName.trim().length === 0)) {
    errors.gameName = 'gameName must be a non-empty string';
  }

  if (playerName !== undefined && (typeof playerName !== 'string' || playerName.trim().length === 0)) {
    errors.playerName = 'playerName must be a non-empty string';
  }

  if (partySize !== undefined && (!Number.isInteger(Number(partySize)) || Number(partySize) <= 0)) {
    errors.partySize = 'partySize must be a positive integer';
  }

  if (contactPhone !== undefined && contactPhone !== null && typeof contactPhone !== 'string') {
    errors.contactPhone = 'contactPhone must be a string';
  }

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    errors.status = `status must be one of: ${VALID_STATUSES.join(', ')}`;
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      data: null,
      message: 'Validation failed',
      errors
    });
  }

  if (partySize !== undefined) {
    req.body.partySize = Number(partySize);
  }
  next();
}

function validateIdParam(req, res, next) {
  const { id } = req.params;
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!id || !uuidPattern.test(id)) {
    return res.status(400).json({
      success: false,
      data: null,
      message: 'Invalid id format in route parameter'
    });
  }
  next();
}

module.exports = { validateCreate, validateUpdate, validateIdParam };
