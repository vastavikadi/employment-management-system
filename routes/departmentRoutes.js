const express = require('express');
const controller = require('../controllers/departmentController');

const router = express.Router();

router.get('/', controller.listDepartments);
router.get('/new', controller.showCreateForm);
router.post('/', controller.createDepartment);
router.get('/:id/edit', controller.showEditForm);
router.put('/:id', controller.updateDepartment);
router.delete('/:id', controller.deleteDepartment);

module.exports = router;
