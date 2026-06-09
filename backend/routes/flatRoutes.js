const express = require('express');
const upload = require('../config/upload');
const { getAllFlats, addFlat } = require('../controllers/flatController');

const router = express.Router();

router.get('/', getAllFlats);
router.post('/', upload.array('images', 8), addFlat);

module.exports = router;
