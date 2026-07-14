import { Request, Response } from "express";
import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from "../../Utils/response/error.response";
import { FriendRequestRepository } from "../../DB/repositories/friendReq.repo";
import {
  FriendRequestModel,
  FriendRequestStatusEnum,
} from "../../DB/models/friendReq.model";
import { UserRepository } from "../../DB/repositories/user.repo";
import UserModel from "../../DB/models/user.model";
import { Types } from "mongoose";
import {
  SendFriendRequestDto,
  CancelFriendRequestDto,
  AcceptFriendRequestDto,
  RejectFriendRequestDto,
} from "./user.validation";

class UserService {
  private readonly _friendReqRepo = new FriendRequestRepository(FriendRequestModel);
  private readonly _userRepo = new UserRepository(UserModel);

 

  getProfile = async (req: Request, res: Response): Promise<Response> => {
    return res.status(200).json({ message: "Success", user: req.user });
  };
  sendFriendRequest = async (req: Request, res: Response): Promise<Response> => {
    const { receiverId }: SendFriendRequestDto = req.params as SendFriendRequestDto;
    const senderId = req.user?._id;

    if (!senderId) {
      throw new BadRequestException("User is not authenticated");
    }

    if (senderId.toString() === receiverId) {
      throw new BadRequestException("You cannot send a friend request to yourself");
    }

    const receiver = await this._userRepo.findById({ id: receiverId });
    if (!receiver) {
      throw new NotFoundException("User not found");
    }

    const existingRequest = await this._friendReqRepo.findOne({
      filter: {
        $or: [
          {
            senderId: new Types.ObjectId(senderId.toString()),
            receiverId: new Types.ObjectId(receiverId),
          },
          {
            senderId: new Types.ObjectId(receiverId),
            receiverId: new Types.ObjectId(senderId.toString()),
          },
        ],
        status: FriendRequestStatusEnum.Pending,
      },
    });

    if (existingRequest) {
      throw new BadRequestException(
        "A pending friend request already exists between you and this user"
      );
    }

    const friendRequest = await this._friendReqRepo.create({
      senderId: new Types.ObjectId(senderId.toString()),
      receiverId: new Types.ObjectId(receiverId),
      status: FriendRequestStatusEnum.Pending,
    });

    return res.status(201).json({
      message: "Friend request sent successfully",
      data: { friendRequest },
    });
  };
  cancelFriendRequest = async (req: Request, res: Response): Promise<Response> => {
    const { requestId }: CancelFriendRequestDto = req.params as CancelFriendRequestDto;
    const userId = req.user?._id;

    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }

    const friendRequest = await this._friendReqRepo.findById({ id: requestId });
    if (!friendRequest) {
      throw new NotFoundException("Friend request not found");
    }

    if (friendRequest.senderId.toString() !== userId.toString()) {
      throw new ForbiddenException("You are not authorized to cancel this friend request");
    }

    if (friendRequest.status !== FriendRequestStatusEnum.Pending) {
      throw new BadRequestException(
        `Cannot cancel a friend request that is already ${friendRequest.status.toLowerCase()}`
      );
    }

    await this._friendReqRepo.updateOne({
      filter: { _id: new Types.ObjectId(requestId) },
      update: {
        status: FriendRequestStatusEnum.Cancelled,
        cancelledAt: new Date(),
        actionBy: new Types.ObjectId(userId.toString()),
      },
    });

    return res.status(200).json({ message: "Friend request cancelled successfully" });
  };
  acceptFriendRequest = async (req: Request, res: Response): Promise<Response> => {
    const { requestId }: AcceptFriendRequestDto = req.params as AcceptFriendRequestDto;
    const userId = req.user?._id;

    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }

    const friendRequest = await this._friendReqRepo.findById({ id: requestId });
    if (!friendRequest) {
      throw new NotFoundException("Friend request not found");
    }

    if (friendRequest.receiverId.toString() !== userId.toString()) {
      throw new ForbiddenException("You are not authorized to accept this friend request");
    }

    if (friendRequest.status !== FriendRequestStatusEnum.Pending) {
      throw new BadRequestException(
        `Cannot accept a friend request that is already ${friendRequest.status.toLowerCase()}`
      );
    }

    await this._friendReqRepo.updateOne({
      filter: { _id: new Types.ObjectId(requestId) },
      update: {
        status: FriendRequestStatusEnum.Accepted,
        acceptedAt: new Date(),
        actionBy: new Types.ObjectId(userId.toString()),
      },
    });

    return res.status(200).json({ message: "Friend request accepted successfully" });
  };
  rejectFriendRequest = async (req: Request, res: Response): Promise<Response> => {
    const { requestId }: RejectFriendRequestDto = req.params as RejectFriendRequestDto;
    const userId = req.user?._id;

    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }

    const friendRequest = await this._friendReqRepo.findById({ id: requestId });
    if (!friendRequest) {
      throw new NotFoundException("Friend request not found");
    }

    if (friendRequest.receiverId.toString() !== userId.toString()) {
      throw new ForbiddenException("You are not authorized to reject this friend request");
    }

    if (friendRequest.status !== FriendRequestStatusEnum.Pending) {
      throw new BadRequestException(
        `Cannot reject a friend request that is already ${friendRequest.status.toLowerCase()}`
      );
    }

    await this._friendReqRepo.updateOne({
      filter: { _id: new Types.ObjectId(requestId) },
      update: {
        status: FriendRequestStatusEnum.Rejected,
        rejectedAt: new Date(),
        actionBy: new Types.ObjectId(userId.toString()),
      },
    });

    return res.status(200).json({ message: "Friend request rejected successfully" });
  };
}

export default new UserService();