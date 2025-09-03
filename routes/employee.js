const express = require('express')
const employeeController = require('../controllers/employee')

const router = express.Router()
router.post('/employee', employeeController.save);
router.get('/employee', employeeController.fetch);
router.get('/employeeId', employeeController.fetchId);

module.exports = router
