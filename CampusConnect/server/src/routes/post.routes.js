import { Router } from 'express';
import * as postController from '../controllers/post.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  createPostSchema,
  postIdParamSchema,
  createCommentSchema,
} from '../validators/community.validator.js';

const router = Router();

router.use(authenticate);

router.post('/', validate(createPostSchema), postController.createPost);
router.get('/', postController.listPosts);
router.get('/:id', validate(postIdParamSchema), postController.getPostById);
router.delete('/:id', validate(postIdParamSchema), postController.deletePost);
router.post('/:id/like', validate(postIdParamSchema), postController.toggleLike);
router.post('/:id/comments', validate(createCommentSchema), postController.addComment);
router.get('/:id/comments', validate(postIdParamSchema), postController.listComments);

export default router;
