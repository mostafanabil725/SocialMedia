import express from "express";
import { Express, Request, Response, NextFunction } from "express";
import { createServer } from "http";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { authRouter, commentsRouter, postsRouter, userRouter, chatRouter } from "./modules";
import { globalErrorHandler, NotFoundException } from "./Utils/response/error.response";
import { PORT } from "./config/config.service";
import { corsOptions } from "./Utils/cors/cors";
import connectDB from "./DB/connection";
import { connectRedis } from "./DB/redis.connection";
import { initSocket } from "./modules/gateway/gateway";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: {
    status: 429,
    message: "Too Many Requests, Please Try Again Later",
  },
});

export const bootstrap = async () => {
  const app: Express = express();
  const httpServer = createServer(app);

 
  app.use(express.json(), cors(corsOptions), helmet(), limiter);
  app.use("/auth", authRouter);
  app.use("/users", userRouter);
  app.use("/posts", postsRouter);
  app.use("/comments", commentsRouter);
  app.use("/chats", chatRouter);

  app.get("/", (req: Request, res: Response, next: NextFunction): Response => {
    return res.status(200).json({ message: "Hello From Our Social Media App" });
  });
  await connectDB();
  await connectRedis();
  app.use("{/*dummy}", (req: Request, res: Response): Response => {
    throw new NotFoundException("Not Found Handler");
  });
  app.use(globalErrorHandler);

  initSocket(httpServer);

  httpServer.listen(PORT, () => {
    console.log(`Server is running on http://127.0.0.1:${PORT}`);
    console.log(`Socket.IO is ready on ws://127.0.0.1:${PORT}`);
  });
};