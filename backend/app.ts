import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import AuthRouter from "./Routes/AuthRoutes";
import AdminRouter from "./Routes/AdminRoutes";
import { isAccountActive } from "./Middlewares/AccountStatus";
import { isAccountAdmin } from "./Middlewares/AdminMiddleware";

dotenv.config();
const app = express();
const PORT = process.env["PORT"]!;
const MONGO_URI = process.env["MONGO_URI"]!;

app.use(cors());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(isAccountActive);
app.use("/", AuthRouter);
app.use("/admin", isAccountAdmin, AdminRouter);

(async function connectAndStart() {
  await mongoose
    .connect(MONGO_URI, {})
    .then(() => {
      console.log("Database is connected");
      app.listen(PORT, () => {
        console.log(`Express app running on port ${PORT}`);
      });
    })
    .catch((err) => {
      if (err) console.log(err.message);
    });
})();

// export { app };
