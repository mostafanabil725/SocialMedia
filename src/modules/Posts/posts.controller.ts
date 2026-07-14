import { Router } from "express";
import PostsService from "./posts.service";
import validationMiddleware from "../../middlewares/validation.middleware";
import { createPostSchema, reactPostSchema } from "./posts.validation";
import { authentication } from "../../middlewares/authentication.middleware";
import { TokenTypeEnum } from "../../Utils/enums/auth.enums";

const postsRouter: Router = Router();

postsRouter.post(
  "/",
  validationMiddleware(createPostSchema),
  authentication(TokenTypeEnum.ACCESS),
  PostsService.createPost
);

postsRouter.post(
  "/:postId/react",
  validationMiddleware(reactPostSchema),
  authentication(TokenTypeEnum.ACCESS),
  PostsService.reactToPost
);

postsRouter.delete(
  "/:postId/react",
  authentication(TokenTypeEnum.ACCESS),
  PostsService.removeReaction
);

postsRouter.get(
  "/:postId",
  PostsService.getPost
);


export { postsRouter };
