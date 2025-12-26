import bcrypt from "bcryptjs";
import Login from "../models/Login.js";
import Shop from "../models/Shop.js";

export const registerShop = async (req, res) => {
  try {
    const { name, phone, email, password, place } = req.body;

    if (!name || !phone || !email || !password || !place) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // check existing email
    const exists = await Login.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // create login
    const login = await Login.create({
      email,
      password: hashedPassword,
      role: "shop",
      isApproved: false, // admin approval needed
    });

    // create shop profile
    await Shop.create({
      loginId: login._id,
      name,
      phone,
      place,
    });

    res.status(201).json({
      message: "Shop registered successfully. Awaiting admin approval.",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Registration failed" });
  }
};
