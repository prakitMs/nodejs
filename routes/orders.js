const express = require("express");
const router = express.Router();
const orderSchema = require("../model/order.model");
const productSchema = require("../model/product.model");

//ค้นหา order ทั้งหมด
router.get("/", async (req, res) => {
  try {
    const data = await orderSchema.find().populate("products.productId");
    res.status(200).json({ message: "success", data });
  } catch (err) {
    res.status(500).json({ message: "error", error: err });
  }
});

//เพิ่ม order
router.post("/", async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    // console.log("productId:", productId, "quantity:", quantity);

    const product = await productSchema.findById(productId);
    // console.log(product.productName);

    if (!product) return res.status(404).json({ message: "ไม่พบ product" });

    if (quantity > product.quantity) {
      return res.status(400).json({
        message: "ไม่สามารถเพิ่ม order ได้เนื่องจาก product ไม่พอ",
      });
    }

    let newQuantity = quantity;

    product.quantity -= quantity;
    newQuantity += quantity;
    await product.save();

    const order = new orderSchema({
      products: [{ productId, quantity }],
    });
    const data = await order.save();

    res.status(200).json({ message: "บันทึก order เรียบร้อย", data });
  } catch (err) {
    res.status(500).json({ message: "error", error: err.message });
  }
});

// ค้นหาจาก id
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = await orderSchema.findById(id).populate("products.productId");
    if (!data) return res.status(404).json({ message: "ไม่พบ Order " });
    res.status(200).json({ message: "success", data });
  } catch (err) {
    res.status(500).json({ message: "error", error: err });
  }
});

module.exports = router;
