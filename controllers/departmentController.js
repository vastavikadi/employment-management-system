const Department = require('../models/Department');
const Employee = require('../models/Employee');

exports.listDepartments = async (req, res) => {
  const departments = await Department.find().sort({ name: 1 }).lean();
  res.render('departments/index', { departments });
};

exports.showCreateForm = (req, res) => {
  res.render('departments/new', { errors: null, formData: {} });
};

exports.createDepartment = async (req, res) => {
  try {
    const { name, description } = req.body;
    await Department.create({ name, description });
    return res.redirect('/departments');
  } catch (error) {
    return res.status(400).render('departments/new', {
      errors: 'Could not create department. Ensure name is unique.',
      formData: req.body
    });
  }
};

exports.showEditForm = async (req, res) => {
  const department = await Department.findById(req.params.id).lean();

  if (!department) {
    return res.status(404).render('404');
  }

  return res.render('departments/edit', { department, errors: null });
};

exports.updateDepartment = async (req, res) => {
  try {
    const { name, description } = req.body;
    const department = await Department.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true, runValidators: true }
    ).lean();

    if (!department) {
      return res.status(404).render('404');
    }

    return res.redirect('/departments');
  } catch (error) {
    const department = await Department.findById(req.params.id).lean();
    return res.status(400).render('departments/edit', {
      department: { ...department, ...req.body },
      errors: 'Could not update department. Ensure name is unique.'
    });
  }
};

exports.deleteDepartment = async (req, res) => {
  const employeeCount = await Employee.countDocuments({ department: req.params.id });

  if (employeeCount > 0) {
    const departments = await Department.find().sort({ name: 1 }).lean();
    return res.status(400).render('departments/index', {
      departments,
      deleteError: 'Cannot delete department that still has employees assigned.'
    });
  }

  await Department.findByIdAndDelete(req.params.id);
  return res.redirect('/departments');
};
