"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postsRouter = void 0;
const express_1 = require("express");
const posts_service_1 = __importDefault(require("./posts.service"));
const validation_middleware_1 = __importDefault(require("../../middlewares/validation.middleware"));
const posts_validation_1 = require("./posts.validation");
const authentication_middleware_1 = require("../../middlewares/authentication.middleware");
const auth_enums_1 = require("../../Utils/enums/auth.enums");
const postsRouter = (0, express_1.Router)();
exports.postsRouter = postsRouter;
postsRouter.post("/", (0, validation_middleware_1.default)(posts_validation_1.createPostSchema), (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), posts_service_1.default.createPost);
postsRouter.post("/:postId/react", (0, validation_middleware_1.default)(posts_validation_1.reactPostSchema), (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), posts_service_1.default.reactToPost);
postsRouter.delete("/:postId/react", (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), posts_service_1.default.removeReaction);
postsRouter.get("/:postId", posts_service_1.default.getPost);
//# sourceMappingURL=posts.controller.js.map