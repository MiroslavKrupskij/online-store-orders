const express = require("express");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

const router = express.Router();

function calculateCartTotal(cart) {
  let totalPrice = 0;
  let totalQuantity = 0;

  cart.items.forEach((item) => {
    if (item.product) {
      totalPrice += item.product.price * item.quantity;
      totalQuantity += item.quantity;
    }
  });

  return {
    totalPrice,
    totalQuantity
  };
}

router.get("/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    let cart = await Cart.findOne({ userId }).populate("items.product");

    if (!cart) {
      cart = await Cart.create({
        userId,
        items: []
      });
    }

    const totals = calculateCartTotal(cart);

    res.json({
      cart,
      totalPrice: totals.totalPrice,
      totalQuantity: totals.totalQuantity
    });
  } catch (error) {
    res.status(500).json({
      message: "Помилка при отриманні кошика",
      error: error.message
    });
  }
});

router.post("/add", async (req, res) => {
  try {
    const { userId = "guest", productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Товар не знайдено"
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        message: "Недостатньо товару на складі"
      });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = await Cart.create({
        userId,
        items: []
      });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        product: productId,
        quantity
      });
    }

    await cart.save();

    cart = await Cart.findOne({ userId }).populate("items.product");

    const totals = calculateCartTotal(cart);

    res.json({
      message: "Товар додано до кошика",
      cart,
      totalPrice: totals.totalPrice,
      totalQuantity: totals.totalQuantity
    });
  } catch (error) {
    res.status(500).json({
      message: "Помилка при додаванні товару до кошика",
      error: error.message
    });
  }
});

router.put("/update", async (req, res) => {
  try {
    const { userId = "guest", productId, quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({
        message: "Кількість повинна бути більшою за 0"
      });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        message: "Кошик не знайдено"
      });
    }

    const item = cart.items.find(
      (cartItem) => cartItem.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        message: "Товар у кошику не знайдено"
      });
    }

    item.quantity = quantity;

    await cart.save();

    cart = await Cart.findOne({ userId }).populate("items.product");

    const totals = calculateCartTotal(cart);

    res.json({
      message: "Кількість товару оновлено",
      cart,
      totalPrice: totals.totalPrice,
      totalQuantity: totals.totalQuantity
    });
  } catch (error) {
    res.status(500).json({
      message: "Помилка при оновленні кошика",
      error: error.message
    });
  }
});

router.delete("/remove", async (req, res) => {
  try {
    const { userId = "guest", productId } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        message: "Кошик не знайдено"
      });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();

    cart = await Cart.findOne({ userId }).populate("items.product");

    const totals = calculateCartTotal(cart);

    res.json({
      message: "Товар видалено з кошика",
      cart,
      totalPrice: totals.totalPrice,
      totalQuantity: totals.totalQuantity
    });
  } catch (error) {
    res.status(500).json({
      message: "Помилка при видаленні товару з кошика",
      error: error.message
    });
  }
});

router.delete("/clear/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        message: "Кошик не знайдено"
      });
    }

    cart.items = [];
    await cart.save();

    res.json({
      message: "Кошик очищено",
      cart,
      totalPrice: 0,
      totalQuantity: 0
    });
  } catch (error) {
    res.status(500).json({
      message: "Помилка при очищенні кошика",
      error: error.message
    });
  }
});

module.exports = router;