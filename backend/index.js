import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import connectDb from './config/db.js';

const port = process.env.PORT || 3000;
const app = express();

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  connectDb();
});
