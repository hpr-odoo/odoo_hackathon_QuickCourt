import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import AuthRouter from "./Routes/AuthRoutes";
// import AnswerRouter from "./Routes/AnswerRoutes";
// MAke this better or use this
// import { isAccountActive } from "./Middlewares/AccountStatus";

dotenv.config();
const app = express();
const PORT = process.env["PORT"]!;
const MONGO_URI = process.env["MONGO_URI"]!;

// CORS configuration to allow frontend requests
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5173/"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
  })
);

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/", AuthRouter);
// app.use("/answer", AnswerRouter);
// app.use(isAccountActive);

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
