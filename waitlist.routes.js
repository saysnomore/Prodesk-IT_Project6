const express = require('express');
const router = express.Router();
const waitlistController = require('../controllers/waitlist.controller');
const { validateCreate, validateUpdate, validateIdParam } = require('../middleware/validate');

router.get('/', waitlistController.getAllEntries);
router.get('/:id', validateIdParam, waitlistController.getEntryById);
router.post('/', validateCreate, waitlistController.createEntry);
router.put('/:id', validateIdParam, validateUpdate, waitlistController.updateEntry);
router.delete('/:id', validateIdParam, waitlistController.deleteEntry);

module.exports = router;
