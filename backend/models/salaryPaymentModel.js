import mongoose from 'mongoose';

const salaryPaymentSchema = new mongoose.Schema(
  {
    user: { // Kon shop owner payment korche
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    employee: { // Kon employee ke payment kora hocche
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Employee',
    },
    amountPaid: {
      type: Number,
      required: true,
    },
    paymentDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    month: { // Kon masher jonno payment
      type: Number,
      required: true, // 1 for January, 12 for December
    },
    year: { // Kon bochorer jonno payment
      type: Number,
      required: true,
    },
    notes: {
      type: String,
    }
  },
  {
    timestamps: true,
  }
);

const SalaryPayment = mongoose.model('SalaryPayment', salaryPaymentSchema);
export default SalaryPayment;
