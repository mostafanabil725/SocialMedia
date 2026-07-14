import { Request, Response } from "express";
import { BadRequestException, NotFoundException } from "../../Utils/response/error.response";
import { CommentRepository } from "../../DB/repositories/comment.repo";
import CommentModel, { CommentDocument } from "../../DB/models/comment.model";
import { UserRepository } from "../../DB/repositories/user.repo";
import UserModel from "../../DB/models/user.model";
import PostModel from "../../DB/models/post.model";
import { CreateCommentDto, ReplyCommentDto } from "./comments.dto";
import { Types } from "mongoose";

class CommentsService {
  private readonly _commentRepo = new CommentRepository(CommentModel);
  private readonly _userRepo = new UserRepository(UserModel);

  createComment = async (req: Request, res: Response): Promise<Response> => {
    const { postId, content }: CreateCommentDto = req.body;
    const userId = req.user?._id;

    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }

    const post = await PostModel.findById(postId);
    if (!post) {
      throw new NotFoundException("Post not found");
    }

    const comment: CommentDocument = await this._commentRepo.create({
      postId: new Types.ObjectId(postId),
      content,
      userId,
    });

    return res.status(201).json({ message: "Comment created successfully", data: { comment } });
  };
  replyToComment = async (req: Request, res: Response): Promise<Response> => {
    const { content }: ReplyCommentDto = req.body;
    const commentId = Array.isArray(req.params.commentId) ? req.params.commentId[0] : req.params.commentId;
    const userId = req.user?._id;

    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }

    if (!commentId) {
      throw new BadRequestException("Comment ID is required");
    }

    const parentComment = await this._commentRepo.findById({ id: commentId });
    if (!parentComment) {
      throw new NotFoundException("Comment not found");
    }

    const reply: CommentDocument = await this._commentRepo.create({
      postId: parentComment.postId,
      content,
      userId,
      parentCommentId: parentComment._id,
    });

    return res.status(201).json({ message: "Reply created successfully", data: { reply } });
  };
}

export default new CommentsService();
