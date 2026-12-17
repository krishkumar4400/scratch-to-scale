import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      required: true,
    },
    color: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const productModel =
  mongoose.models.Products || mongoose.model("Products", productSchema);
export default productModel;
