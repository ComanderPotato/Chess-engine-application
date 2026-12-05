import "./configs/env.js";
import connect_db from "./configs/db.js";
import { server } from "./server.js";
import "./socket/socket.server.js";

async function startServer() {
  const PORT = Number(process.env.PORT);
  const HOST = process.env.HOST || "0.0.0.0";
  await connect_db();
  server.listen(PORT, HOST, () => {
    console.log(`Listening on http://localhost:${PORT}`);
  });
}

startServer();
