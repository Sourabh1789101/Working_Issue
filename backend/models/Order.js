import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  name: String,
  sku: String,
  qty: { type: Number, required: true },
  price: { type: Number, required: true },
});

const orderSchema = new mongoose.Schema(
  {
    customer: { type: String, default: '' },
    email: { type: String, default: '' },
    items: [orderItemSchema],
    total: { type: Number, default: 0 },
    status: { type: String, default: 'New', enum: ['New', 'Paid', 'Shipped', 'Refunded', 'Cancelled'] },
    shippingAddress: {
      company: { type: String, default: '' },
      contactPerson: { type: String, default: '' },
      address: { type: String, default: '' },
      city: { type: String, default: '' },
      zipCode: { type: String, default: '' },
    },
    paymentMethod: { type: String, default: 'net30' },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
