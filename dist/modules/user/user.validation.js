"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectFriendRequestSchema = exports.acceptFriendRequestSchema = exports.cancelFriendRequestSchema = exports.sendFriendRequestSchema = exports.userValidation = void 0;
const zod_1 = require("zod");
exports.userValidation = {};
const receiverIdParam = zod_1.z.object({
    receiverId: zod_1.z.string().min(1, { message: "Receiver ID is required" }),
});
const requestIdParam = zod_1.z.object({
    requestId: zod_1.z.string().min(1, { message: "Friend request ID is required" }),
});
exports.sendFriendRequestSchema = {
    params: receiverIdParam,
};
exports.cancelFriendRequestSchema = {
    params: requestIdParam,
};
exports.acceptFriendRequestSchema = {
    params: requestIdParam,
};
exports.rejectFriendRequestSchema = {
    params: requestIdParam,
};
//# sourceMappingURL=user.validation.js.map