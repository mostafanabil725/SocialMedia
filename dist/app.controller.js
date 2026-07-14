"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = void 0;
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = require("express-rate-limit");
const modules_1 = require("./modules");
const error_response_1 = require("./Utils/response/error.response");
const config_service_1 = require("./config/config.service");
const cors_2 = require("./Utils/cors/cors");
const connection_1 = __importDefault(require("./DB/connection"));
const redis_connection_1 = require("./DB/redis.connection");
const gateway_1 = require("./modules/gateway/gateway");
const limiter = (0, express_rate_limit_1.rateLimit)({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        status: 429,
        message: "Too Many Requests, Please Try Again Later",
    },
});
const bootstrap = async () => {
    const app = (0, express_1.default)();
    const httpServer = (0, http_1.createServer)(app);
    app.use(express_1.default.json(), (0, cors_1.default)(cors_2.corsOptions), (0, helmet_1.default)(), limiter);
    app.use("/auth", modules_1.authRouter);
    app.use("/users", modules_1.userRouter);
    app.use("/posts", modules_1.postsRouter);
    app.use("/comments", modules_1.commentsRouter);
    app.use("/chats", modules_1.chatRouter);
    app.get("/", (req, res, next) => {
        return res.status(200).json({ message: "Hello From Our Social Media App" });
    });
    await (0, connection_1.default)();
    await (0, redis_connection_1.connectRedis)();
    app.use("{/*dummy}", (req, res) => {
        throw new error_response_1.NotFoundException("Not Found Handler");
    });
    app.use(error_response_1.globalErrorHandler);
    (0, gateway_1.initSocket)(httpServer);
    httpServer.listen(config_service_1.PORT, () => {
        console.log(`Server is running on http://127.0.0.1:${config_service_1.PORT}`);
        console.log(`Socket.IO is ready on ws://127.0.0.1:${config_service_1.PORT}`);
    });
};
exports.bootstrap = bootstrap;
//# sourceMappingURL=app.controller.js.map