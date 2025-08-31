import mongoose from 'mongoose';

const shopSchema = new mongoose.Schema(
  {
    owner: { // Kon user ei dokan-er malik (admin)
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    shopName: {
      type: String,
      required: [true, 'Shop name is required'],
      trim: true,
    },
    shopAddress: {
      type: String,
      required: [true, 'Shop address is required'],
    },
    // Future details like GST number can be added here
  },
  {
    timestamps: true,
  }
);

const Shop = mongoose.model('Shop', shopSchema);
export default Shop;
