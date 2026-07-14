"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageRepository = void 0;
const database_repo_1 = require("../database.repo");
class MessageRepository extends database_repo_1.DatabaseRepository {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
}
exports.MessageRepository = MessageRepository;
//# sourceMappingURL=message.repo.js.map