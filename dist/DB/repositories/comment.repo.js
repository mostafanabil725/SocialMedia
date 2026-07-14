"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentRepository = void 0;
const database_repo_1 = require("../database.repo");
class CommentRepository extends database_repo_1.DatabaseRepository {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
}
exports.CommentRepository = CommentRepository;
//# sourceMappingURL=comment.repo.js.map