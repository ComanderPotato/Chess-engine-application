import express from "express";
import path from "path";
import registerRoutes from "./features/index.js";
import cookieParser from "cookie-parser";
import { errorHandler } from "./shared/middleware/error-handler.middleware.js";
import { bypassAuth } from "./shared/middleware/bypass-auth.middleware.js";
import { createServer } from "http";
const app = express();
export const server = createServer(app);

// const __dirname = path.resolve(_);

// app.use(bypassAuth);
app.use(express.json());
app.use(cookieParser());
registerRoutes(app);
// app.use(errorHandler);

// app.get("/", (req, res) => {
//   res.json({ welcome: "Hello" });
// });
app.use(express.static("public"));
app.use("/dist", express.static("dist"));
app.get("/", (req, res) => {});

export default app;
