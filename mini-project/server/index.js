import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import userRoute from "./router/userRoute.js";
import hotelRoute from "./router/hotelRoute.js";
import apartmentRoute from "./router/apartmentRoute.js";
import villaRoute from "./router/villaRoute.js";

mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

const app = express();
app.use(cors());
app.use(express.json());
console.log(process.env.CLOUDINARY_API_KEY);

app.use("/users", userRoute);
app.use("/hotels", hotelRoute);
app.use("/apartments", apartmentRoute);
app.use("/villas", villaRoute);

const port = process.env.PORT;
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
