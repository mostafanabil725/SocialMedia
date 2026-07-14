"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const error_response_1 = require("../../Utils/response/error.response");
const comment_repo_1 = require("../../DB/repositories/comment.repo");
const comment_model_1 = __importDefault(require("../../DB/models/comment.model"));
const user_repo_1 = require("../../DB/repositories/user.repo");
const user_model_1 = __importDefault(require("../../DB/models/user.model"));
const post_model_1 = __importDefault(require("../../DB/models/post.model"));
const mongoose_1 = require("mongoose");
class CommentsService {
    _commentRepo = new comment_repo_1.CommentRepository(comment_model_1.default);
    _userRepo = new user_repo_1.UserRepository(user_model_1.default);
    createComment = async (req, res) => {
        const { postId, content } = req.body;
        const userId = req.user?._id;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        const post = await post_model_1.default.findById(postId);
        if (!post) {
            throw new error_response_1.NotFoundException("Post not found");
        }
        const comment = await this._commentRepo.create({
            postId: new mongoose_1.Types.ObjectId(postId),
            content,
            userId,
        });
        return res.status(201).json({ message: "Comment created successfully", data: { comment } });
    };
    replyToComment = async (req, res) => {
        const { content } = req.body;
        const commentId = Array.isArray(req.params.commentId) ? req.params.commentId[0] : req.params.commentId;
        const userId = req.user?._id;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        if (!commentId) {
            throw new error_response_1.BadRequestException("Comment ID is required");
        }
        const parentComment = await this._commentRepo.findById({ id: commentId });
        if (!parentComment) {
            throw new error_response_1.NotFoundException("Comment not found");
        }
        const reply = await this._commentRepo.create({
            postId: parentComment.postId,
            content,
            userId,
            parentCommentId: parentComment._id,
        });
        return res.status(201).json({ message: "Reply created successfully", data: { reply } });
    };
}
exports.default = new CommentsService();
//# sourceMappingURL=comments.service.js.map