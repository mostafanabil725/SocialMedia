import { Router } from "express";
import CommentsService from "./comments.service";
import validationMiddleware from "../../middlewares/validation.middleware";
import { createCommentSchema, replyCommentSchema } from "./comments.validation";
import { authentication } from "../../middlewares/authentication.middleware";
import { TokenTypeEnum } from "../../Utils/enums/auth.enums";

const commentsRouter: Router = Router();

commentsRouter.post(
  "/",
  validationMiddleware(createCommentSchema),
  authentication(TokenTypeEnum.ACCESS),
  CommentsService.createComment
);

commentsRouter.post(
  "/:commentId/reply",
  validationMiddleware(replyCommentSchema),
  authentication(TokenTypeEnum.ACCESS),
  CommentsService.replyToComment
);

export { commentsRouter };
