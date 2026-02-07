const express = require('express');
const router = express.Router();
const employeeRoutes = require('./employee');
const authRoutes = require('./auth');

router.use('/employee', employeeRoutes);
router.use('/auth', authRoutes);

module.exports = router;