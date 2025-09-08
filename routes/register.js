var express = require("express");
var router = express.Router();
var userSchema = require("../model/user.model");
const bcrypt = require("bcrypt");

//ลงทะเบียน
router.post("/", async function (req, res, next) {
  try {
    let { name, age, email, phone, password } = req.body;

    if (!name || !age || !email || !phone || !password) {
      return res.status(400).send({ message: "กรุณากรอกข้อมูลให้ครบถ้วน" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new userSchema({
      name,
      age,
      email,
      phone,
      password: hashedPassword,
      userStatus: false,
    });

    await user.save();

    return res.status(201).json({
      message: "success",
      data: user,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "เกิดข้อผิดพลาดในระบบ",
      error: err.message,
    });
  }
});

module.exports = router;
