import * as projectService from '../services/project.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const createProject = async (req, res) => {
  const project = await projectService.createProject(req.user, req.body);
  return sendSuccess(res, { statusCode: 201, message: 'Project created', data: { project } });
};

export const listProjects = async (req, res) => {
  const data = await projectService.listProjects(req.user, req.query);
  return sendSuccess(res, { statusCode: 200, message: 'Projects fetched', data });
};

export const getProjectById = async (req, res) => {
  const project = await projectService.getProjectById(req.user, req.params.id);
  return sendSuccess(res, { statusCode: 200, message: 'Project fetched', data: { project } });
};

export const updateProject = async (req, res) => {
  const project = await projectService.updateProject(req.user, req.params.id, req.body);
  return sendSuccess(res, { statusCode: 200, message: 'Project updated', data: { project } });
};

export const deleteProject = async (req, res) => {
  await projectService.deleteProject(req.user, req.params.id);
  return sendSuccess(res, { statusCode: 200, message: 'Project deleted', data: null });
};

export const requestToJoin = async (req, res) => {
  const joinRequest = await projectService.requestToJoin(
    req.user,
    req.params.id,
    req.body.message
  );
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Join request submitted',
    data: { joinRequest },
  });
};

export const listJoinRequests = async (req, res) => {
  const data = await projectService.listJoinRequests(req.user, req.params.id, req.query);
  return sendSuccess(res, { statusCode: 200, message: 'Join requests fetched', data });
};

export const respondToJoinRequest = async (req, res) => {
  const joinRequest = await projectService.respondToJoinRequest(
    req.user,
    req.params.requestId,
    req.body.action
  );
  return sendSuccess(res, {
    statusCode: 200,
    message: `Join request ${req.body.action}ed`,
    data: { joinRequest },
  });
};
