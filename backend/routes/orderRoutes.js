const express = require("express");
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const Product = require("../models/Product");

const router = express.Router();

router.post("/checkout", async (req, res) => {
  try {
    const {
      userId = "guest",
      customerName,
      customerEmail,
      customerPhone,
      deliveryAddress
    } = req.body;

    const cart = await Cart.findOne({ userId }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        message: "Кошик порожній"
      });
    }

    let totalPrice = 0;

    const orderItems = cart.items.map((item) => {
      totalPrice += item.product.price * item.quantity;

      return {
        product: item.product._id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity
      };
    });

    const order = await Order.create({
      customerName,
      customerEmail,
      customerPhone,
      deliveryAddress,
      items: orderItems,
      totalPrice,
      deliveryStatus: "Нове"
    });

    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: {
          stock: -item.quantity
        }
      });
    }

    cart.items = [];
    await cart.save();

    res.status(201).json({
      message: "Замовлення успішно оформлено",
      order
    });
  } catch (error) {
    res.status(500).json({
      message: "Помилка при оформленні замовлення",
      error: error.message
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Помилка при отриманні замовлень",
      error: error.message
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Замовлення не знайдено"
      });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message: "Помилка при отриманні замовлення",
      error: error.message
    });
  }
});

router.put("/:id/status", async (req, res) => {
  try {
    const { deliveryStatus } = req.body;

    const allowedStatuses = [
      "Нове",
      "В обробці",
      "Відправлено",
      "Доставлено",
      "Скасовано"
    ];

    if (!allowedStatuses.includes(deliveryStatus)) {
      return res.status(400).json({
        message: "Некоректний статус доставки"
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { deliveryStatus },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Замовлення не знайдено"
      });
    }

    res.json({
      message: "Статус доставки оновлено",
      order
    });
  } catch (error) {
    res.status(500).json({
      message: "Помилка при оновленні статусу",
      error: error.message
    });
  }
});

module.exports = router;