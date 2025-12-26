import mongoose from "mongoose";

const ShopSchema = new mongoose.Schema(
  {
    loginId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Login",
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    place: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Shop", ShopSchema);
