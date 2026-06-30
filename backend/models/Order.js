import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  items: [
    {
      productId: String,
      title: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true },
      imageUrl: String
    }
  ],
  totalAmount: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

const OrderModel = mongoose.model('Order', orderSchema);

// JSON Fallback path
const jsonPath = path.resolve('data/orders.json');

const ensureJsonFile = () => {
  const dir = path.dirname(jsonPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(jsonPath)) {
    fs.writeFileSync(jsonPath, JSON.stringify([], null, 2));
  }
};

export const getOrders = async () => {
  if (mongoose.connection.readyState === 1) {
    return await OrderModel.find().sort({ createdAt: -1 });
  } else {
    ensureJsonFile();
    const data = fs.readFileSync(jsonPath, 'utf8');
    return JSON.parse(data);
  }
};

export const addOrder = async (orderData) => {
  if (mongoose.connection.readyState === 1) {
    const newOrder = new OrderModel(orderData);
    return await newOrder.save();
  } else {
    ensureJsonFile();
    const data = fs.readFileSync(jsonPath, 'utf8');
    const ordersList = JSON.parse(data);
    const newOrder = {
      id: Date.now().toString(),
      ...orderData,
      createdAt: new Date().toISOString()
    };
    ordersList.unshift(newOrder);
    fs.writeFileSync(jsonPath, JSON.stringify(ordersList, null, 2));
    return newOrder;
  }
};

export default OrderModel;
