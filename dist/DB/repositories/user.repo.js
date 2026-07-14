"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const database_repo_1 = require("../database.repo");
class UserRepository extends database_repo_1.DatabaseRepository {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
}
exports.UserRepository = UserRepository;
//# sourceMappingURL=user.repo.js.map