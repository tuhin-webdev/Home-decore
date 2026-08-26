import express from 'express';
import { Order } from '../models/Order.js';
import { isDbConnected } from '../config/db.js';

const router = express.Router();

let memoryOrders = [];

// @route   POST /api/orders
router.post('/', async (req, res) => {
  try {
    const {
      items,
      totalItems,
      subtotal,
      deliveryTotal,
      discount,
      grandTotal,
      shippingInfo
    } = req.body;

    const refCode = req.body.refCode || `#FURN-${Math.floor(10000 + Math.random() * 90000)}`;

    const orderData = {
      refCode,
      items,
      totalItems: Number(totalItems),
      subtotal: Number(subtotal),
      deliveryTotal: Number(deliveryTotal),
      discount: Number(discount) || 0,
      grandTotal: Number(grandTotal),
      shippingInfo,
      status: 'processing',
      createdAt: new Date().toISOString()
    };

    if (isDbConnected) {
      const newOrder = new Order(orderData);
      const savedOrder = await newOrder.save();
      return res.status(201).json({
        success: true,
        message: 'Order created successfully and saved in MongoDB',
        data: savedOrder
      });
    }

    memoryOrders.unshift(orderData);
    res.status(201).json({
      success: true,
      message: 'Order recorded successfully in backend',
      data: orderData
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// @route   GET /api/orders
router.get('/', async (req, res) => {
  try {
    if (isDbConnected) {
      const orders = await Order.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: orders.length, data: orders });
    }
    res.json({ success: true, count: memoryOrders.length, data: memoryOrders });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;

