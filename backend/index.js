import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import registrationRouter from "./routes/registrationRoutes.js";

mongoose.connect("mongodb://localhost:27017/PetCare")
.then(()=>console.log("Connection to MongoDB successfull"))
.catch((e)=>console.log("error to connect MongoDB",e))

const server = express()

server.use(express.json())

server.use(cors({origin:"http://localhost:5173"}))

server.listen(8000,()=>console.log("Server running on port 8000"))

server.use("/api/registers",registrationRouter)