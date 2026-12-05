import { Server } from "socket.io";
import { server } from "../server.js";
import { leaveQueue, queueForGame } from "./event.queue.js";
import { Socket } from "node_modules/socket.io/dist/socket.js";

export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
});
io.engine.on("connection_error", (err) => {
  console.log(err.req); // the request object
  console.log(err.code); // the error code, for example 1
  console.log(err.message); // the error message, for example "Session ID unknown"
  console.log(err.context); // some additional error context
});
io.on("connection", (socket) => {
  socket.on("find-game", async (userId) => queueForGame(io, socket, userId));
  socket.on("disconnect", () => {
    leaveQueue(socket);
    console.log("Client disconnected:", socket.id);
  });
});

// Players queue, emit find-game event
// Match found i.e., two players in queue
// get both user ids and create game with their ids
// create game with their ids, then join them to room with game id
