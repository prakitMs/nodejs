const mongoose = require("mongoose");
const { Schema } = mongoose;

const productSchema = new Schema(
  {
    productName: { type: String },
    price: { type: Number },
    quantity: { type: Number },
  },
  {
    timestamps: true,
  }
);
module.exports = mongoose.model("product", productSchema);
