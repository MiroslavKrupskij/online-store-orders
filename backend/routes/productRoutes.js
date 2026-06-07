const express = require("express");
const Product = require("../models/Product");

const router = express.Router();
router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";

    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { category: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } }
          ]
        }
      : {};

    const products = await Product.find(filter).sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: "Помилка при отриманні товарів",
      error: error.message
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Товар не знайдено"
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: "Помилка при отриманні товару",
      error: error.message
    });
  }
});

module.exports = router;