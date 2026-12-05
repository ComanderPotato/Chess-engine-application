import express from "express";
import * as moveController from "./move.controller.js";
import { requireAuth } from "@/shared/middleware/require-auth.middleware.js";

const router = express.Router({ mergeParams: true });

router.get("/", moveController.getMovesForActive);

router.post("/make", moveController.makeMoveOnBoard);

export default router;
