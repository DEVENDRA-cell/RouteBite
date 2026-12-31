import express from "express"
import { signIn, signOut, signUp } from "../controllers/authControllers.js";
const authRouter = express.Router();

authRouter.post("/signUp",signUp);
authRouter.post("/signIn",signIn);
authRouter.get("/signOut",signOut);

export default authRouter;