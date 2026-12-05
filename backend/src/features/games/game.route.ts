import express from "express";
import * as gameController from "./game.controller.js";
import moveRouter from "./moves/move.route.js";
import { requireAuth } from "@/shared/middleware/require-auth.middleware.js";

const router = express.Router();

router.get("/", requireAuth, gameController.getGames);

// For dev purposes
router.post("/", gameController.startGame);

// Gets the game with the associated ID
router.get("/:gameId", gameController.getGame);

// updates the game with the associated ID
router.patch("/:gameId", gameController.updateGameState);

// Deletes the game with the associated ID
router.delete("/:gameId", gameController.removeGame);

// Updates the board state with the associated ID
router.get("/:gameId/board-state", gameController.getGamesBoardState);

// Pulls a currently live game (Joins the socket room)
router.get("/:gameId/watch", gameController.watchGame);

router.get("/:gameId/replay", gameController.getReplay);

// Move endpoint with the associated ID
router.use("/:gameId/moves", moveRouter);

export default router;
