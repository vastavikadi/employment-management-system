const express = require('express');
const controller = require('../controllers/employeeController');

const router = express.Router();

router.get('/', controller.listEmployees);
router.get('/new', controller.showCreateForm);
router.post('/', controller.createEmployee);
router.get('/:id/edit', controller.showEditForm);
router.put('/:id', controller.updateEmployee);
router.delete('/:id', controller.deleteEmployee);

module.exports = router;
