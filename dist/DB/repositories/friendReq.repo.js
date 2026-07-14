"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FriendRequestRepository = void 0;
const database_repo_1 = require("../database.repo");
class FriendRequestRepository extends database_repo_1.DatabaseRepository {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
}
exports.FriendRequestRepository = FriendRequestRepository;
//# sourceMappingURL=friendReq.repo.js.map