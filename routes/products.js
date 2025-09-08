var express = require("express");
var router = express.Router();
var productSchema = require("../model/product.model");

//ค้นหา product ทั้งหมด

router.get("/", async function (req, res) {
  try {
    const data = await productSchema.find({});
    res.status(200).send({ status: 200, message: "ค้นหาสำเร็จ", data });
  } catch (err) {
    res
      .status(500)
      .send({ status: 500, message: "เกิดข้อผิดพลาด", error: err });
  }
});

//ค้นหา product จาก id
router.get("/:id", async function (req, res) {
  const { id } = req.params;
  let data = await productSchema.findById(id, {});
  res.status(200).json({ status: 200, message: "ค้นหาสำเร็จ", data });
});

//เพิ่ม product
router.post("/", async function (req, res) {
  try {
    const { productName, price, quantity } = req.body;

    let product = new productSchema({
      productName,
      price,
      quantity,
    });
    const data = await product.save();
    res.status(200).json({ message: "เพิ่ม product สำเร็จ", data });
  } catch (err) {
    res.send(err);
  }
});

//update product
router.put("/:id", async function (req, res) {
  try {
    const { id } = req.params;
    const { productName, price, quantity } = req.body;

    const data = await productSchema.findByIdAndUpdate(
      id,
      {
        productName: productName,
        price: price,
        quantity: quantity,
      },
      { new: true }
    );

    if (!data) {
      return res.status(404).json({ message: "ไม่พบ product" });
    }

    res.status(200).json({ message: "อัพเดตสำเร็จ", data });
  } catch (err) {
    res.status(500).json({ message: "error", error: err });
  }
});

//ลบ product
router.delete("/:id", async function (req, res) {
  try {
    const { id } = req.params;

    const data = await productSchema.findByIdAndDelete(id);

    if (!data) {
      return res
        .status(404)
        .json({ status: 404, message: "ไม่พบสินค้าที่ต้องการลบ" });
    }

    res.status(200).json({
      status: 200,
      message: "ลบสินค้าสำเร็จ",
      data,
    });
  } catch (err) {
    res.status(500).json({
      status: 500,
      message: "เกิดข้อผิดพลาดในการลบสินค้า",
      error: err.message,
    });
  }
});

module.exports = router;
