import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema(
  {
    user: { // Kon shop owner-er customer
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    address: {
      type: String,
    },
    // Future loyalty points can be added here
    // loyaltyPoints: { type: Number, default: 0 }
  },
  {
    timestamps: true,
  }
);

// To prevent a customer with the same phone number for the same shop owner
customerSchema.index({ user: 1, phone: 1 }, { unique: true });

const Customer = mongoose.model('Customer', customerSchema);
export default Customer;
