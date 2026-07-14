"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const error_response_1 = require("../../Utils/response/error.response");
const friendReq_repo_1 = require("../../DB/repositories/friendReq.repo");
const friendReq_model_1 = require("../../DB/models/friendReq.model");
const user_repo_1 = require("../../DB/repositories/user.repo");
const user_model_1 = __importDefault(require("../../DB/models/user.model"));
const mongoose_1 = require("mongoose");
class UserService {
    _friendReqRepo = new friendReq_repo_1.FriendRequestRepository(friendReq_model_1.FriendRequestModel);
    _userRepo = new user_repo_1.UserRepository(user_model_1.default);
    getProfile = async (req, res) => {
        return res.status(200).json({ message: "Success", user: req.user });
    };
    sendFriendRequest = async (req, res) => {
        const { receiverId } = req.params;
        const senderId = req.user?._id;
        if (!senderId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        if (senderId.toString() === receiverId) {
            throw new error_response_1.BadRequestException("You cannot send a friend request to yourself");
        }
        const receiver = await this._userRepo.findById({ id: receiverId });
        if (!receiver) {
            throw new error_response_1.NotFoundException("User not found");
        }
        const existingRequest = await this._friendReqRepo.findOne({
            filter: {
                $or: [
                    {
                        senderId: new mongoose_1.Types.ObjectId(senderId.toString()),
                        receiverId: new mongoose_1.Types.ObjectId(receiverId),
                    },
                    {
                        senderId: new mongoose_1.Types.ObjectId(receiverId),
                        receiverId: new mongoose_1.Types.ObjectId(senderId.toString()),
                    },
                ],
                status: friendReq_model_1.FriendRequestStatusEnum.Pending,
            },
        });
        if (existingRequest) {
            throw new error_response_1.BadRequestException("A pending friend request already exists between you and this user");
        }
        const friendRequest = await this._friendReqRepo.create({
            senderId: new mongoose_1.Types.ObjectId(senderId.toString()),
            receiverId: new mongoose_1.Types.ObjectId(receiverId),
            status: friendReq_model_1.FriendRequestStatusEnum.Pending,
        });
        return res.status(201).json({
            message: "Friend request sent successfully",
            data: { friendRequest },
        });
    };
    cancelFriendRequest = async (req, res) => {
        const { requestId } = req.params;
        const userId = req.user?._id;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        const friendRequest = await this._friendReqRepo.findById({ id: requestId });
        if (!friendRequest) {
            throw new error_response_1.NotFoundException("Friend request not found");
        }
        if (friendRequest.senderId.toString() !== userId.toString()) {
            throw new error_response_1.ForbiddenException("You are not authorized to cancel this friend request");
        }
        if (friendRequest.status !== friendReq_model_1.FriendRequestStatusEnum.Pending) {
            throw new error_response_1.BadRequestException(`Cannot cancel a friend request that is already ${friendRequest.status.toLowerCase()}`);
        }
        await this._friendReqRepo.updateOne({
            filter: { _id: new mongoose_1.Types.ObjectId(requestId) },
            update: {
                status: friendReq_model_1.FriendRequestStatusEnum.Cancelled,
                cancelledAt: new Date(),
                actionBy: new mongoose_1.Types.ObjectId(userId.toString()),
            },
        });
        return res.status(200).json({ message: "Friend request cancelled successfully" });
    };
    acceptFriendRequest = async (req, res) => {
        const { requestId } = req.params;
        const userId = req.user?._id;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        const friendRequest = await this._friendReqRepo.findById({ id: requestId });
        if (!friendRequest) {
            throw new error_response_1.NotFoundException("Friend request not found");
        }
        if (friendRequest.receiverId.toString() !== userId.toString()) {
            throw new error_response_1.ForbiddenException("You are not authorized to accept this friend request");
        }
        if (friendRequest.status !== friendReq_model_1.FriendRequestStatusEnum.Pending) {
            throw new error_response_1.BadRequestException(`Cannot accept a friend request that is already ${friendRequest.status.toLowerCase()}`);
        }
        await this._friendReqRepo.updateOne({
            filter: { _id: new mongoose_1.Types.ObjectId(requestId) },
            update: {
                status: friendReq_model_1.FriendRequestStatusEnum.Accepted,
                acceptedAt: new Date(),
                actionBy: new mongoose_1.Types.ObjectId(userId.toString()),
            },
        });
        return res.status(200).json({ message: "Friend request accepted successfully" });
    };
    rejectFriendRequest = async (req, res) => {
        const { requestId } = req.params;
        const userId = req.user?._id;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        const friendRequest = await this._friendReqRepo.findById({ id: requestId });
        if (!friendRequest) {
            throw new error_response_1.NotFoundException("Friend request not found");
        }
        if (friendRequest.receiverId.toString() !== userId.toString()) {
            throw new error_response_1.ForbiddenException("You are not authorized to reject this friend request");
        }
        if (friendRequest.status !== friendReq_model_1.FriendRequestStatusEnum.Pending) {
            throw new error_response_1.BadRequestException(`Cannot reject a friend request that is already ${friendRequest.status.toLowerCase()}`);
        }
        await this._friendReqRepo.updateOne({
            filter: { _id: new mongoose_1.Types.ObjectId(requestId) },
            update: {
                status: friendReq_model_1.FriendRequestStatusEnum.Rejected,
                rejectedAt: new Date(),
                actionBy: new mongoose_1.Types.ObjectId(userId.toString()),
            },
        });
        return res.status(200).json({ message: "Friend request rejected successfully" });
    };
}
exports.default = new UserService();
//# sourceMappingURL=user.service.js.map