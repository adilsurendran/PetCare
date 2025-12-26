import express from "express";
import { registerShop } from "../controllers/registrationController.js";

const registrationRouter = express.Router();

registrationRouter.post("/shop", registerShop);

export default registrationRouter;