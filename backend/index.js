dotenv.config();
import express from 'express';
import dotenv from 'dotenv';
import connectDb from './config/db.js';
import cookieParser from 'cookie-parser';
import authRouter from './routes/authRoutes.js';
import cors from "cors";

const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",authRouter);
app.use(cors({
  origin:"http://localhost:5173",
  credentials:true 
  // for cookie tranfer.
}))

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  connectDb();
});
