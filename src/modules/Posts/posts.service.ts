import { Request, Response } from "express";
import { BadRequestException, NotFoundException } from "../../Utils/response/error.response";
import { PostRepository } from "../../DB/repositories/post.repo";
import PostModel, { PostDocument } from "../../DB/models/post.model";
import { UserRepository } from "../../DB/repositories/user.repo";
import UserModel from "../../DB/models/user.model";
import { Types } from "mongoose";
import { CreatePostDto, ReactPostDto } from "./post.dto";
import { PostAvailabilityEnum, ReactionTypeEnum } from "../../Utils/enums/auth.enums";

class PostsService {
  private readonly _postRepo = new PostRepository(PostModel);
  private readonly _userRepo = new UserRepository(UserModel);

  createPost = async (req: Request, res: Response): Promise<Response> => {
    const { content, attachments = [], tags = [], availability }: CreatePostDto = req.body;
    if (!content?.trim() && attachments.length === 0) {
      throw new BadRequestException("Post must contain content or at least one attachment");
    }
    const userId = req.user?._id;
    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }
    const taggedUsers = tags.length > 0
      ? await this._userRepo.find({ filter: { _id: { $in: tags.map((tag) => new Types.ObjectId(tag)) } } })
      : [];
    const post: PostDocument = await this._postRepo.create({
      content: content?.trim() ?? "",
      attachments,
      tags: taggedUsers.map((user) => user._id),
      availability: (availability ?? PostAvailabilityEnum.AVAILABLE) as PostAvailabilityEnum,
      createdBy: userId,
    });
    return res.status(201).json({ message: "Post created successfully", data: { post } });
  };
  reactToPost = async (req: Request, res: Response): Promise<Response> => {
    const postId = Array.isArray(req.params.postId) ? req.params.postId[0] : req.params.postId;
    const userId = req.user?._id;

    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }
    if (!postId) {
      throw new BadRequestException("Post ID is required");
    }

    const { reactionType }: ReactPostDto = req.body;

    if (!Object.values(ReactionTypeEnum).includes(reactionType as ReactionTypeEnum)) {
      throw new BadRequestException(
        `Invalid reaction type. Must be one of: ${Object.values(ReactionTypeEnum).join(", ")}`
      );
    }

    const post = await this._postRepo.findById({ id: postId });
    if (!post) {
      throw new NotFoundException("Post not found");
    }

    const existingReaction = post.reactions.find(
      (reaction) => reaction.userId.toString() === userId.toString()
    );

    if (existingReaction) {
      if (existingReaction.type === reactionType) {
        throw new BadRequestException(`You have already reacted with ${reactionType} on this post`);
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
  removeReaction = async (req: Request, res: Response): Promise<Response> => {
    const postId = Array.isArray(req.params.postId) ? req.params.postId[0] : req.params.postId;
    const userId = req.user?._id;

    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }
    if (!postId) {
      throw new BadRequestException("Post ID is required");
    }

    const post = await this._postRepo.findById({ id: postId });
    if (!post) {
      throw new NotFoundException("Post not found");
    }

    const existingReaction = post.reactions.find(
      (reaction) => reaction.userId.toString() === userId.toString()
    );

    if (!existingReaction) {
      throw new BadRequestException("You have not reacted to this post yet");
    }

    await this._postRepo.updateOne({
      filter: { _id: postId },
      update: { $pull: { reactions: { userId } } },
    });

    return res.status(200).json({ message: "Reaction removed successfully" });
  };
  getPost = async (req: Request, res: Response): Promise<Response> => {
    const postId = Array.isArray(req.params.postId) ? req.params.postId[0] : req.params.postId;
    if (!postId) {
      throw new BadRequestException("Post ID is required");
    }
    const post = await this._postRepo.findById({ id: postId });
    if (!post) {
      throw new NotFoundException("Post not found");
    }
    return res.status(200).json({ message: "Post fetched successfully", data: { post } });
  };
}

export default new PostsService();