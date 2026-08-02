const waitlistModel = require('../models/waitlist.model');
const { sanitizeObject } = require('../utils/sanitize');

function logAnalytics(action) {
  console.log(`[Analytics] User interacted with Game Waitlist CRUD API with Route Parameters - action: ${action}`);
}

function getAllEntries(req, res) {
  const { status } = req.query;
  const entries = waitlistModel.getAll(status);

  if (entries.length === 0) {
    return res.status(200).json({
      success: true,
      data: [],
      message: 'No data found'
    });
  }

  res.status(200).json({
    success: true,
    data: entries,
    message: 'Waitlist entries retrieved successfully'
  });
}

function getEntryById(req, res) {
  const { id } = req.params;
  const entry = waitlistModel.getById(id);

  if (!entry) {
    return res.status(404).json({
      success: false,
      data: null,
      message: `No waitlist entry found for id ${id}`
    });
  }

  res.status(200).json({
    success: true,
    data: entry,
    message: 'Waitlist entry retrieved successfully'
  });
}

function createEntry(req, res) {
  const sanitizedBody = sanitizeObject(req.body);
  const entry = waitlistModel.create(sanitizedBody);
  logAnalytics('create');

  res.status(201).json({
    success: true,
    data: entry,
    message: 'Waitlist entry created successfully'
  });
}

function updateEntry(req, res) {
  const { id } = req.params;
  const sanitizedBody = sanitizeObject(req.body);
  const updated = waitlistModel.update(id, sanitizedBody);

  if (!updated) {
    return res.status(404).json({
      success: false,
      data: null,
      message: `No waitlist entry found for id ${id}`
    });
  }

  logAnalytics('update');

  res.status(200).json({
    success: true,
    data: updated,
    message: 'Waitlist entry updated successfully'
  });
}

function deleteEntry(req, res) {
  const { id } = req.params;
  const deleted = waitlistModel.remove(id);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      data: null,
      message: `No waitlist entry found for id ${id}`
    });
  }

  logAnalytics('delete');

  res.status(200).json({
    success: true,
    data: { id },
    message: 'Waitlist entry deleted successfully'
  });
}

module.exports = {
  getAllEntries,
  getEntryById,
  createEntry,
  updateEntry,
  deleteEntry
};
