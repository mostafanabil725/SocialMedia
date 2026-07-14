"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentsRouter = void 0;
const express_1 = require("express");
const comments_service_1 = __importDefault(require("./comments.service"));
const validation_middleware_1 = __importDefault(require("../../middlewares/validation.middleware"));
const comments_validation_1 = require("./comments.validation");
const authentication_middleware_1 = require("../../middlewares/authentication.middleware");
const auth_enums_1 = require("../../Utils/enums/auth.enums");
const commentsRouter = (0, express_1.Router)();
exports.commentsRouter = commentsRouter;
commentsRouter.post("/", (0, validation_middleware_1.default)(comments_validation_1.createCommentSchema), (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), comments_service_1.default.createComment);
commentsRouter.post("/:commentId/reply", (0, validation_middleware_1.default)(comments_validation_1.replyCommentSchema), (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), comments_service_1.default.replyToComment);
//# sourceMappingURL=comments.controller.js.map