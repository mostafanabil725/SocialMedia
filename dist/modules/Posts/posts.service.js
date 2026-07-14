"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const error_response_1 = require("../../Utils/response/error.response");
const post_repo_1 = require("../../DB/repositories/post.repo");
const post_model_1 = __importDefault(require("../../DB/models/post.model"));
const user_repo_1 = require("../../DB/repositories/user.repo");
const user_model_1 = __importDefault(require("../../DB/models/user.model"));
const mongoose_1 = require("mongoose");
const auth_enums_1 = require("../../Utils/enums/auth.enums");
class PostsService {
    _postRepo = new post_repo_1.PostRepository(post_model_1.default);
    _userRepo = new user_repo_1.UserRepository(user_model_1.default);
    createPost = async (req, res) => {
        const { content, attachments = [], tags = [], availability } = req.body;
        if (!content?.trim() && attachments.length === 0) {
            throw new error_response_1.BadRequestException("Post must contain content or at least one attachment");
        }
        const userId = req.user?._id;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        const taggedUsers = tags.length > 0
            ? await this._userRepo.find({ filter: { _id: { $in: tags.map((tag) => new mongoose_1.Types.ObjectId(tag)) } } })
            : [];
        const post = await this._postRepo.create({
            content: content?.trim() ?? "",
            attachments,
            tags: taggedUsers.map((user) => user._id),
            availability: (availability ?? auth_enums_1.PostAvailabilityEnum.AVAILABLE),
            createdBy: userId,
        });
        return res.status(201).json({ message: "Post created successfully", data: { post } });
    };
    reactToPost = async (req, res) => {
        const postId = Array.isArray(req.params.postId) ? req.params.postId[0] : req.params.postId;
        const userId = req.user?._id;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        if (!postId) {
            throw new error_response_1.BadRequestException("Post ID is required");
        }
        const { reactionType } = req.body;
        if (!Object.values(auth_enums_1.ReactionTypeEnum).includes(reactionType)) {
            throw new error_response_1.BadRequestException(`Invalid reaction type. Must be one of: ${Object.values(auth_enums_1.ReactionTypeEnum).join(", ")}`);
        }
        const post = await this._postRepo.findById({ id: postId });
        if (!post) {
            throw new error_response_1.NotFoundException("Post not found");
        }
        const existingReaction = post.reactions.find((reaction) => reaction.userId.toString() === userId.toString());
        if (existingReaction) {
            if (existingReaction.type === reactionType) {
                throw new error_response_1.BadRequestException(`You have already reacted with ${reactionType} on this post`);
            }
            await this._postRepo.updateOne({
                filter: { _id: postId, "reactions.userId": userId },
                update: { $set: { "reactions.$.type": reactionType } },
            });
            return res.status(200).json({
                message: `Reaction updated to ${reactionType} successfully`,
                data: { reactionType },
            });
        }
        await this._postRepo.updateOne({
            filter: { _id: postId },
            update: { $addToSet: { reactions: { userId, type: reactionType } } },
        });
        return res.status(200).json({
            message: `Post reacted with ${reactionType} successfully`,
            data: { reactionType },
        });
    };
    removeReaction = async (req, res) => {
        const postId = Array.isArray(req.params.postId) ? req.params.postId[0] : req.params.postId;
        const userId = req.user?._id;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        if (!postId) {
            throw new error_response_1.BadRequestException("Post ID is required");
        }
        const post = await this._postRepo.findById({ id: postId });
        if (!post) {
            throw new error_response_1.NotFoundException("Post not found");
        }
        const existingReaction = post.reactions.find((reaction) => reaction.userId.toString() === userId.toString());
        if (!existingReaction) {
            throw new error_response_1.BadRequestException("You have not reacted to this post yet");
        }
        await this._postRepo.updateOne({
            filter: { _id: postId },
            update: { $pull: { reactions: { userId } } },
        });
        return res.status(200).json({ message: "Reaction removed successfully" });
    };
    getPost = async (req, res) => {
        const postId = Array.isArray(req.params.postId) ? req.params.postId[0] : req.params.postId;
        if (!postId) {
            throw new error_response_1.BadRequestException("Post ID is required");
        }
        const post = await this._postRepo.findById({ id: postId });
        if (!post) {
            throw new error_response_1.NotFoundException("Post not found");
        }
        return res.status(200).json({ message: "Post fetched successfully", data: { post } });
    };
}
exports.default = new PostsService();
//# sourceMappingURL=posts.service.js.map