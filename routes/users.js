var express = require("express");
var router = express.Router();
var userSchema = require("../model/user.model");

router.get("/", async function (req, res, next) {
  let data = await userSchema.find({});
  res.status(200).json({ status: 200, message: "success", data });
});

//แก้ไขสิทธ์
router.put("/:id", async function (req, res) {
  try {
    const { id } = req.params;
    const { userStatus } = req.body;

    const data = await userSchema.findByIdAndUpdate(
      id,
      { userStatus },
      { new: true }
    );

    if (!data) {
      return res.status(404).send({ message: "ไม่พบ User" });
    }

    return res.status(200).send({ message: "Approved", data });
  } catch (err) {
    res.status(500).json({ message: "error", error: err });
  }
});

// router.post("/", async function (req, res, next) {
//   try {
//     let { name, age, email, phone } = req.body;

//     let user = new userSchema({
//       name,
//       age,
//       email,
//       phone,
//       userStatus: false,
//     });
//     const data = await user.save();
//     res.status(200).json({ message: "success", data });
//   } catch (err) {
//     res.send(err);
//   }
// });

module.exports = router;
