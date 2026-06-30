import { getOrders, addOrder } from '../models/Order.js';
import { sendOrderConfirmationEmail } from '../services/emailService.js';

export const getAllOrders = async (req, res) => {
  try {
    const orders = await getOrders();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving orders', error: error.message });
  }
};

export const createOrder = async (req, res) => {
  try {
    const { customerName, customerEmail, customerPhone, items, totalAmount } = req.body;

    if (!customerName || !customerEmail || !customerPhone || !items || !totalAmount) {
      return res.status(400).json({ message: 'customerName, customerEmail, customerPhone, items, and totalAmount are required.' });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order items must be a non-empty array.' });
    }

    const newOrder = await addOrder({
      customerName,
      customerEmail,
      customerPhone,
      items,
      totalAmount: parseFloat(totalAmount)
    });

    // Send email asynchronously (fire and forget) to avoid delaying response
    sendOrderConfirmationEmail({
      customerName,
      customerEmail,
      orderId: newOrder.id || newOrder._id,
      totalAmount: parseFloat(totalAmount),
      items
    }).catch(error => {
      console.error('Background email send failed:', error.message);
    });

    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: 'Error placing order', error: error.message });
  }
};

export const sendTestOrderConfirmationEmail = async (req, res) => {
  try {
    const { customerEmail, customerName = 'Test Customer', orderId = 'TEST-ORDER', totalAmount = 0, items = [] } = req.body;

    if (!customerEmail) {
      return res.status(400).json({ message: 'customerEmail is required.' });
    }

    const result = await sendOrderConfirmationEmail({
      customerName,
      customerEmail,
      orderId,
      totalAmount,
      items
    });

    if (result.success) {
      return res.json({ message: 'Test confirmation email sent.', ...result });
    }

    return res.status(500).json({ message: 'Failed to send test confirmation email.', ...result });
  } catch (error) {
    res.status(500).json({ message: 'Error sending test confirmation email', error: error.message });
  }
};
