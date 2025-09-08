import express from "express";
import {
  checkAuth,
  loginController,
  logoutController,
  registerController,
  updateProfileController,
} from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/login", loginController);
router.post("/register", registerController);
router.post("/logout", logoutController);

router.put("/update-profile", protectRoute, updateProfileController);

router.get("/check", protectRoute, checkAuth);

export default router;
