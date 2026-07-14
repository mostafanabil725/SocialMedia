import { Router } from "express";
import userService from "./user.service";
import validationMiddleware from "../../middlewares/validation.middleware";
import {
  sendFriendRequestSchema,
  cancelFriendRequestSchema,
  acceptFriendRequestSchema,
  rejectFriendRequestSchema,
} from "./user.validation";
import { authentication } from "../../middlewares/authentication.middleware";
import { TokenTypeEnum } from "../../Utils/enums/auth.enums";

const userRouter: Router = Router();


userRouter.get(
  "/profile",
  authentication(TokenTypeEnum.ACCESS),
  userService.getProfile
);

userRouter.post(
  "/friend-requests/:receiverId",
  validationMiddleware(sendFriendRequestSchema),
  authentication(TokenTypeEnum.ACCESS),
  userService.sendFriendRequest
);

userRouter.delete(
  "/friend-requests/:requestId/cancel",
  validationMiddleware(cancelFriendRequestSchema),
  authentication(TokenTypeEnum.ACCESS),
  userService.cancelFriendRequest
);

userRouter.patch(
  "/friend-requests/:requestId/accept",
  validationMiddleware(acceptFriendRequestSchema),
  authentication(TokenTypeEnum.ACCESS),
  userService.acceptFriendRequest
);

userRouter.patch(
  "/friend-requests/:requestId/reject",
  validationMiddleware(rejectFriendRequestSchema),
  authentication(TokenTypeEnum.ACCESS),
  userService.rejectFriendRequest
);

export { userRouter };
