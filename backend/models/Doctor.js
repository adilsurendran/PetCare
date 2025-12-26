import mongoose from "mongoose";

const DoctorSchema = new mongoose.Schema(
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
      trim: true,
    },

    phone: {
      type: String,
      required: true,
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },

    age: {
      type: Number,
      required: true,
      min: 18,
    },

    qualification: {
      type: String,
      required: true,
    },

    experience: {
      type: Number, // years
      required: true,
      min: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", DoctorSchema);
