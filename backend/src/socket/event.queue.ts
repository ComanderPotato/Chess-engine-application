import { uuid } from "node_modules/zod/v4/core/regexes.js";
import { Server, Socket } from "socket.io";
import { randomUUID } from "node:crypto";
import { createNewGame } from "@/features/games/game.service.js";
import mongoose from "mongoose";
import { b } from "node_modules/vitest/dist/chunks/suite.d.udJtyAgw.js";
let queue: string[] = [];
let matchmakingQueue = new Set<string>();

let matchmaking = new Map<string, mongoose.Types.ObjectId>();

export async function queueForGame(
  server: Server,
  socket: Socket,
  userId: mongoose.Types.ObjectId,
): Promise<void> {
  if (matchmaking.has(socket.id)) {
    matchmaking.delete(socket.id);
  } else {
    if (matchmaking.size >= 1) {
      await foundGame(server, socket, userId);
    } else {
      matchmaking.set(socket.id, userId);
    }
  }
}
export async function foundGame(
  server: Server,
  socket: Socket,
  userId: mongoose.Types.ObjectId,
): Promise<void> {
  const whitePlayer = { socketId: socket.id, userId };
  const opponentSocketId = matchmaking.keys().next().value!;
  const blackPlayer = {
    socketId: opponentSocketId,
    userId: matchmaking.get(opponentSocketId),
  };
  matchmaking.delete(opponentSocketId);

  const newGame = await createNewGame({
    player1Id: whitePlayer.userId,
    player2Id: blackPlayer.userId!,
    gameLength: 10,
  });

  server.to(whitePlayer.socketId).emit("found-game", newGame._id);
  server.to(blackPlayer.socketId).emit("found-game", newGame._id);
}

export async function leaveQueue(socket: Socket): Promise<void> {
  socket.off("find-game", queueForGame);
  if (matchmakingQueue.has(socket.id)) matchmakingQueue.delete(socket.id);
}
