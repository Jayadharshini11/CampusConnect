import * as postService from '../services/post.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const createPost = async (req, res) => {
  const post = await postService.createPost(req.user, req.body);
  return sendSuccess(res, { statusCode: 201, message: 'Post created', data: { post } });
};

export const listPosts = async (req, res) => {
  const data = await postService.listPosts(req.user, req.query);
  return sendSuccess(res, { statusCode: 200, message: 'Posts fetched', data });
};

export const getPostById = async (req, res) => {
  const post = await postService.getPostById(req.user, req.params.id);
  return sendSuccess(res, { statusCode: 200, message: 'Post fetched', data: { post } });
};

export const deletePost = async (req, res) => {
  await postService.deletePost(req.user, req.params.id);
  return sendSuccess(res, { statusCode: 200, message: 'Post deleted', data: null });
};

export const toggleLike = async (req, res) => {
  const result = await postService.toggleLike(req.user, req.params.id);
  return sendSuccess(res, { statusCode: 200, message: 'Post like updated', data: result });
};

export const addComment = async (req, res) => {
  const comment = await postService.addComment(req.user, req.params.id, req.body.content);
  return sendSuccess(res, { statusCode: 201, message: 'Comment added', data: { comment } });
};

export const listComments = async (req, res) => {
  const data = await postService.listComments(req.user, req.params.id, req.query);
  return sendSuccess(res, { statusCode: 200, message: 'Comments fetched', data });
};
