"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoutes = void 0;
const express_1 = require("express");
const user_controller_1 = require("./user.controller");
const router = (0, express_1.Router)();
exports.userRoutes = router;
router.get("/", user_controller_1.userController.getAllUsers);
router.get("/:id", user_controller_1.userController.getUserById);
router.post("/", user_controller_1.userController.createUser);
router.patch("/:id", user_controller_1.userController.updateUser);
router.delete("/:id", user_controller_1.userController.deleteUser);
//# sourceMappingURL=user.routes.js.map