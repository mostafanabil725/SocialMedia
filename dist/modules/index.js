"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatRouter = exports.commentsRouter = exports.postsRouter = exports.userRouter = exports.authRouter = void 0;
// Main module exports
var index_1 = require("./Auth/index");
Object.defineProperty(exports, "authRouter", { enumerable: true, get: function () { return index_1.authRouter; } });
var index_2 = require("./User/index");
Object.defineProperty(exports, "userRouter", { enumerable: true, get: function () { return index_2.userRouter; } });
var index_3 = require("./Posts/index");
Object.defineProperty(exports, "postsRouter", { enumerable: true, get: function () { return index_3.postsRouter; } });
var index_4 = require("./Comments/index");
Object.defineProperty(exports, "commentsRouter", { enumerable: true, get: function () { return index_4.commentsRouter; } });
var index_5 = require("./Chat/index");
Object.defineProperty(exports, "chatRouter", { enumerable: true, get: function () { return index_5.chatRouter; } });
//# sourceMappingURL=index.js.map