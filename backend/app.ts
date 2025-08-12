import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import AuthRouter from "./Routes/AuthRoutes";
import AdminRouter from "./Routes/AdminRoutes";
import SportRouter from "./Routes/SportRoutes";
import VenueRouter from "./Routes/VenueRoutes";
import BookingRouter from "./Routes/BookingRoutes";
import UserRouter from "./Routes/UserRoutes";
import OwnerDashboardRouter from "./Routes/OwnerDashboardRoutes";
import OwnerRouter from "./Routes/OwnerRoutes";
import { isAccountActive } from "./Middlewares/AccountStatus";
import { isAccountAdmin } from "./Middlewares/AdminMiddleware";

dotenv.config();
const app = express();
const PORT = process.env["PORT"]!;
const MONGO_URI = process.env["MONGO_URI"]!;

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5173/"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 200,
  })
);

app.use(cookieParser());
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(express.json({ limit: "10mb" }));
app.use(isAccountActive);
app.use("/", AuthRouter);
app.use("/admin", isAccountAdmin, AdminRouter);
app.use("/sport", SportRouter);
app.use("/venue", VenueRouter);
app.use("/book", BookingRouter);
app.use("/user", UserRouter);
app.use("/owner", OwnerDashboardRouter);
app.use("/owner", OwnerRouter);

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
