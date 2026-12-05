import express from "express";
import * as authController from "./auth.controller.js";
import { registerSchema, validate } from "./auth.validation.js";
import { requireAuth } from "@/shared/middleware/require-auth.middleware.js";

const router = express.Router();

router.post("/login", authController.login);

router.post(
  "/register",
  validate("body", registerSchema),
  authController.register,
);
router.post("/logout", authController.logout);

router.post("/forgot-password", authController.forgotPassword);

router.post(
  "/me/reset-password",
  requireAuth,
  authController.resetAuthenticatedPassword,
);

export default router;
