const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const router = express.Router();
const userSchema = require("../model/user.model");

const JWT_SECRET = "MY_SUPER_SECRET_KEY";

//ลงชื่อเข้าใช้
router.post("/", async function (req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "กรุณากรอก email และ password" });
    }

    const existingUser = await userSchema
      .findOne({ email })
      .select("+password");

    if (!existingUser) {
      return res.status(404).json({ message: "ไม่พบ user ในระบบ" });
    }

    if (existingUser.userStatus === false) {
      return res.status(403).json({ message: "ไม่มีสิทธิ์เข้าถึง" });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (!isPasswordValid) {
      return res.status(401).json({ message: "รหัสผ่านไม่ถูกต้อง" });
    }

    const token = jwt.sign(
      { id: existingUser._id, email: existingUser.email },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    const { password: _, ...userData } = existingUser.toObject();

    return res.status(200).json({
      message: "เข้าสู่ระบบสำเร็จ",
      token,
      data: userData,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "เกิดข้อผิดพลาดในระบบ", error: err.message });
  }
});

module.exports = router;
