import express from "express";
import * as userController from "./user.controller.js";
import { requireAuth } from "@/shared/middleware/require-auth.middleware.js";

const router = express.Router();

// Get current user
router.get("/me", requireAuth, userController.getMyUserProfile);
// Get update current user
router.patch("/me", requireAuth, userController.updateUserProfile); // Update user
// Get delete current user
router.delete("/me", requireAuth, userController.deleteUser); // Delete user

router.post("/me/friends", userController.dummy); // Update friends (add)

router.get("/me/settings", userController.dummy); // Get user settings

// Update user settings
router.patch("/me/settings", userController.dummy); // Update user settings

router.get("/:username", userController.getUsersPublicProfile); // Get user

// Get public users games
router.get("/:username/games", userController.getUsersGames); // Get user

// Get users friends
router.get("/:username/friends", userController.getUsersFriends); // Get friends

const authenticatedRouter = express.Router();
authenticatedRouter.use(requireAuth);

export default router;
