const Employee = require('../models/Employee');
const Department = require('../models/Department');

exports.listEmployees = async (req, res) => {
  const employees = await Employee.find()
    .populate('department')
    .sort({ createdAt: -1 })
    .lean();

  res.render('employees/index', { employees });
};

exports.showCreateForm = async (req, res) => {
  const departments = await Department.find().sort({ name: 1 }).lean();
  res.render('employees/new', { departments, errors: null, formData: {} });
};

exports.createEmployee = async (req, res) => {
  try {
    await Employee.create(req.body);
    return res.redirect('/employees');
  } catch (error) {
    const departments = await Department.find().sort({ name: 1 }).lean();
    return res.status(400).render('employees/new', {
      departments,
      errors: 'Could not create employee. Check required fields and unique email.',
      formData: req.body
    });
  }
};

exports.showEditForm = async (req, res) => {
  const employee = await Employee.findById(req.params.id).lean();

  if (!employee) {
    return res.status(404).render('404');
  }

  const departments = await Department.find().sort({ name: 1 }).lean();
  return res.render('employees/edit', { employee, departments, errors: null });
};

exports.updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).lean();

    if (!employee) {
      return res.status(404).render('404');
    }

    return res.redirect('/employees');
  } catch (error) {
    const employee = await Employee.findById(req.params.id).lean();
    const departments = await Department.find().sort({ name: 1 }).lean();
    return res.status(400).render('employees/edit', {
      employee: { ...employee, ...req.body },
      departments,
      errors: 'Could not update employee. Check required fields and unique email.'
    });
  }
};

exports.deleteEmployee = async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  return res.redirect('/employees');
};
