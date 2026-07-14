"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRouter = void 0;
const express_1 = require("express");
const user_service_1 = __importDefault(require("./user.service"));
const validation_middleware_1 = __importDefault(require("../../middlewares/validation.middleware"));
const user_validation_1 = require("./user.validation");
const authentication_middleware_1 = require("../../middlewares/authentication.middleware");
const auth_enums_1 = require("../../Utils/enums/auth.enums");
const userRouter = (0, express_1.Router)();
exports.userRouter = userRouter;
userRouter.get("/profile", (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), user_service_1.default.getProfile);
userRouter.post("/friend-requests/:receiverId", (0, validation_middleware_1.default)(user_validation_1.sendFriendRequestSchema), (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), user_service_1.default.sendFriendRequest);
userRouter.delete("/friend-requests/:requestId/cancel", (0, validation_middleware_1.default)(user_validation_1.cancelFriendRequestSchema), (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), user_service_1.default.cancelFriendRequest);
userRouter.patch("/friend-requests/:requestId/accept", (0, validation_middleware_1.default)(user_validation_1.acceptFriendRequestSchema), (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), user_service_1.default.acceptFriendRequest);
userRouter.patch("/friend-requests/:requestId/reject", (0, validation_middleware_1.default)(user_validation_1.rejectFriendRequestSchema), (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), user_service_1.default.rejectFriendRequest);
//# sourceMappingURL=user.controller.js.map