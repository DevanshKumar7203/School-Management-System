import { registerUser, loginUser, logoutUser } from "../controllers/userController.js";
import express from "express";
import { auth, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post('/register', registerUser);

router.post('/login', loginUser);

router.post('/logout', logoutUser);

// router.post('/test', auth, authorize("ADMIN"), test)

export default router