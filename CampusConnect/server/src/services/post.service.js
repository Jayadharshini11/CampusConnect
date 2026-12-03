import Post from '../models/Post.model.js';
import Comment from '../models/Comment.model.js';
import { ROLES } from '../constants/roles.js';
import { AppError } from '../utils/AppError.js';
import { assertSameCollege } from '../middleware/auth.middleware.js';
import { buildPaginationMeta, getPaginationParams } from '../utils/pagination.js';

export const createPost = async (currentUser, payload) => {
  return Post.create({
    ...payload,
    collegeId: currentUser.collegeId,
    authorId: currentUser.id,
  });
};

export const listPosts = async (currentUser, query = {}) => {
  const { page, limit, skip } = getPaginationParams(query);
  const filter = {
    collegeId:
      currentUser.role === ROLES.SUPER_ADMIN && query.collegeId
        ? query.collegeId
        : currentUser.collegeId,
  };

  if (query.category) filter.category = query.category;
  if (query.q) {
    const regex = new RegExp(query.q, 'i');
    filter.$or = [{ title: regex }, { content: regex }, { tags: regex }];
  }

  const [items, total] = await Promise.all([
    Post.find(filter)
      .populate('authorId', 'name department avatarUrl')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Post.countDocuments(filter),
  ]);

  return { items, pagination: buildPaginationMeta({ total, page, limit }) };
};

export const getPostById = async (currentUser, postId) => {
  const post = await Post.findById(postId).populate('authorId', 'name department avatarUrl');
  if (!post) {
    throw new AppError(404, 'Post not found');
  }
  assertSameCollege(currentUser, post.collegeId);
  return post;
};

export const deletePost = async (currentUser, postId) => {
  const post = await Post.findById(postId);
  if (!post) {
    throw new AppError(404, 'Post not found');
  }
  assertSameCollege(currentUser, post.collegeId);

  const isAuthor = post.authorId.toString() === currentUser.id;
  const isAdmin =
    currentUser.role === ROLES.COLLEGE_ADMIN || currentUser.role === ROLES.SUPER_ADMIN;
  if (!isAuthor && !isAdmin) {
    throw new AppError(403, 'Not authorized to delete this post');
  }

  await Comment.deleteMany({ postId: post._id });
  await post.deleteOne();
};

export const toggleLike = async (currentUser, postId) => {
  const post = await Post.findById(postId);
  if (!post) {
    throw new AppError(404, 'Post not found');
  }
  assertSameCollege(currentUser, post.collegeId);

  const index = post.likes.findIndex((id) => id.toString() === currentUser.id);
  let liked;
  if (index === -1) {
    post.likes.push(currentUser.id);
    liked = true;
  } else {
    post.likes.splice(index, 1);
    liked = false;
  }
  post.likesCount = post.likes.length;
  await post.save();

  return { liked, likesCount: post.likesCount };
};

export const addComment = async (currentUser, postId, content) => {
  const post = await Post.findById(postId);
  if (!post) {
    throw new AppError(404, 'Post not found');
  }
  assertSameCollege(currentUser, post.collegeId);

  const comment = await Comment.create({
    collegeId: post.collegeId,
    postId: post._id,
    authorId: currentUser.id,
    content,
  });

  post.commentsCount += 1;
  await post.save();

  return comment;
};

export const listComments = async (currentUser, postId, query = {}) => {
  const post = await Post.findById(postId);
  if (!post) {
    throw new AppError(404, 'Post not found');
  }
  assertSameCollege(currentUser, post.collegeId);

  const { page, limit, skip } = getPaginationParams(query);
  const filter = { postId: post._id };

  const [items, total] = await Promise.all([
    Comment.find(filter)
      .populate('authorId', 'name department avatarUrl')
      .sort({ createdAt: 1 })
      .skip(skip)
      .limit(limit),
    Comment.countDocuments(filter),
  ]);

  return { items, pagination: buildPaginationMeta({ total, page, limit }) };
};
