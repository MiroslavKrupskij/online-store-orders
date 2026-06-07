const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

router.get("/sales", async (req, res) => {
  try {
    const orders = await Order.find();

    const completedOrders = orders.filter(
      (order) => order.deliveryStatus !== "Скасовано"
    );

    const totalOrders = completedOrders.length;

    const totalSales = completedOrders.reduce(
      (sum, order) => sum + order.totalPrice,
      0
    );

    const totalProductsSold = completedOrders.reduce((sum, order) => {
      const orderQuantity = order.items.reduce(
        (itemSum, item) => itemSum + item.quantity,
        0
      );

      return sum + orderQuantity;
    }, 0);

    const statusReport = orders.reduce((report, order) => {
      if (!report[order.deliveryStatus]) {
        report[order.deliveryStatus] = 0;
      }

      report[order.deliveryStatus] += 1;

      return report;
    }, {});

    res.json({
      totalOrders,
      totalSales,
      totalProductsSold,
      statusReport
    });
  } catch (error) {
    res.status(500).json({
      message: "Помилка при формуванні звіту",
      error: error.message
    });
  }
});

module.exports = router;