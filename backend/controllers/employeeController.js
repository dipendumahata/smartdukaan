import Employee from '../models/employeeModel.js';
import SalaryPayment from '../models/salaryPaymentModel.js';

const addEmployee = async (req, res) => {
  const { name, role, monthlySalary, joiningDate } = req.body;

  const employee = new Employee({
    name,
    role,
    monthlySalary,
    joiningDate,
    user: req.user._id,
  });

  const createdEmployee = await employee.save();
  res.status(201).json(createdEmployee);
};
const getEmployees = async (req, res) => {
  const employees = await Employee.find({ user: req.user._id });

  // For each employee, calculate total paid and pending salary
  const employeesWithSalaryDetails = await Promise.all(
    employees.map(async (employee) => {
      const payments = await SalaryPayment.find({ employee: employee._id });
      const totalPaid = payments.reduce((acc, payment) => acc + payment.amountPaid, 0);

      const joining = new Date(employee.joiningDate);
      const now = new Date();
      const monthsWorked = (now.getFullYear() - joining.getFullYear()) * 12 + (now.getMonth() - joining.getMonth()) + 1;
      
      const totalSalaryToBePaid = monthsWorked * employee.monthlySalary;
      const pendingSalary = totalSalaryToBePaid - totalPaid;

      return {
        ...employee.toObject(),
        totalPaid,
        pendingSalary,
      };
    })
  );

  res.json(employeesWithSalaryDetails);
};
const getSalarySummary = async (req, res) => {
  const payments = await SalaryPayment.find({ user: req.user._id });

  // Group payments by month and year
  const summary = payments.reduce((acc, payment) => {
    const monthYear = `${payment.month}/${payment.year}`;
    if (!acc[monthYear]) {
      acc[monthYear] = 0;
    }
    acc[monthYear] += payment.amountPaid;
    return acc;
  }, {});

  // Format the data for the chart
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const chartData = Object.keys(summary).map(key => {
    const [month, year] = key.split('/');
    return {
      name: `${monthNames[month - 1]} '${year.toString().slice(-2)}`, // e.g., "Aug '25"
      "Total Salary Paid": summary[key],
    };
  });

  res.json(chartData);
};
const paySalary = async (req, res) => {
  const { amountPaid, month, year, notes } = req.body;
  const employee = await Employee.findById(req.params.id);

  if (employee) {
    // User ownership check
    if (employee.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized for this employee');
    }

    const payment = new SalaryPayment({
      user: req.user._id,
      employee: req.params.id,
      amountPaid,
      month,
      year,
      notes,
    });

    const createdPayment = await payment.save();

    // Notun Expense Entry toiri kora hocche
    // Ei entry ta dashboard-e "Total Expense" hishabe dekhabe
    await Expense.create({
        user: req.user._id,
        type: 'salary',
        amount: amountPaid,
        description: `Salary paid to ${employee.name} for ${month}/${year}`,
        date: createdPayment.paymentDate,
    });

    res.status(201).json(createdPayment);
  } else {
    res.status(404);
    throw new Error('Employee not found');
  }
};

export { addEmployee, getEmployees, getSalarySummary, paySalary };
