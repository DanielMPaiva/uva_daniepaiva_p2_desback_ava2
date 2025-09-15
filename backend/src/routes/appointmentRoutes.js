const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const auth = require('../middlewares/authMiddleware');

router.use(auth);
router.get('/', appointmentController.listByDate);
router.post('/', appointmentController.create);
router.patch('/:id/status', appointmentController.updateStatus);

module.exports = router;
