import Project from '../models/Project.model.js';
import JoinRequest from '../models/JoinRequest.model.js';
import { JOIN_REQUEST_STATUS, PROJECT_STATUS } from '../constants/statuses.js';
import { ROLES } from '../constants/roles.js';
import { AppError } from '../utils/AppError.js';
import { assertSameCollege } from '../middleware/auth.middleware.js';
import { buildPaginationMeta, getPaginationParams } from '../utils/pagination.js';

export const createProject = async (currentUser, payload) => {
  const project = await Project.create({
    ...payload,
    collegeId: currentUser.collegeId,
    ownerId: currentUser.id,
    members: [{ userId: currentUser.id, role: 'owner' }],
  });

  return project;
};

export const listProjects = async (currentUser, query = {}) => {
  const { page, limit, skip } = getPaginationParams(query);
  const filter = {
    collegeId: currentUser.role === ROLES.SUPER_ADMIN && query.collegeId
      ? query.collegeId
      : currentUser.collegeId,
  };

  if (query.status) filter.status = query.status;
  if (query.tag) filter.tags = { $in: [new RegExp(query.tag, 'i')] };
  if (query.q) {
    const regex = new RegExp(query.q, 'i');
    filter.$or = [{ title: regex }, { description: regex }, { techStack: regex }];
  }

  const [items, total] = await Promise.all([
    Project.find(filter)
      .populate('ownerId', 'name email department')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Project.countDocuments(filter),
  ]);

  return { items, pagination: buildPaginationMeta({ total, page, limit }) };
};

export const getProjectById = async (currentUser, projectId) => {
  const project = await Project.findById(projectId)
    .populate('ownerId', 'name email department')
    .populate('members.userId', 'name email department skills');

  if (!project) {
    throw new AppError(404, 'Project not found');
  }

  assertSameCollege(currentUser, project.collegeId);
  return project;
};

export const updateProject = async (currentUser, projectId, payload) => {
  const project = await Project.findById(projectId);
  if (!project) {
    throw new AppError(404, 'Project not found');
  }

  assertSameCollege(currentUser, project.collegeId);
  if (project.ownerId.toString() !== currentUser.id) {
    throw new AppError(403, 'Only the project owner can update this project');
  }

  Object.assign(project, payload);
  await project.save();
  return project;
};

export const deleteProject = async (currentUser, projectId) => {
  const project = await Project.findById(projectId);
  if (!project) {
    throw new AppError(404, 'Project not found');
  }

  assertSameCollege(currentUser, project.collegeId);

  const isOwner = project.ownerId.toString() === currentUser.id;
  const isAdmin =
    currentUser.role === ROLES.COLLEGE_ADMIN || currentUser.role === ROLES.SUPER_ADMIN;

  if (!isOwner && !isAdmin) {
    throw new AppError(403, 'Not authorized to delete this project');
  }

  await JoinRequest.deleteMany({ projectId: project._id });
  await project.deleteOne();
};

export const requestToJoin = async (currentUser, projectId, message) => {
  const project = await Project.findById(projectId);
  if (!project) {
    throw new AppError(404, 'Project not found');
  }

  assertSameCollege(currentUser, project.collegeId);

  if (project.status !== PROJECT_STATUS.OPEN) {
    throw new AppError(400, 'Project is not open for join requests');
  }

  const alreadyMember = project.members.some(
    (m) => m.userId.toString() === currentUser.id
  );
  if (alreadyMember) {
    throw new AppError(409, 'You are already a member of this project');
  }

  if (project.members.length >= project.maxMembers) {
    throw new AppError(400, 'Project has reached maximum capacity');
  }

  const existing = await JoinRequest.findOne({
    projectId: project._id,
    requesterId: currentUser.id,
  });

  if (existing && existing.status === JOIN_REQUEST_STATUS.PENDING) {
    throw new AppError(409, 'Join request already pending');
  }

  if (existing) {
    existing.status = JOIN_REQUEST_STATUS.PENDING;
    existing.message = message;
    await existing.save();
    return existing;
  }

  return JoinRequest.create({
    collegeId: project.collegeId,
    projectId: project._id,
    requesterId: currentUser.id,
    message,
  });
};

export const listJoinRequests = async (currentUser, projectId, query = {}) => {
  const project = await Project.findById(projectId);
  if (!project) {
    throw new AppError(404, 'Project not found');
  }

  assertSameCollege(currentUser, project.collegeId);
  if (project.ownerId.toString() !== currentUser.id) {
    throw new AppError(403, 'Only the project owner can view join requests');
  }

  const { page, limit, skip } = getPaginationParams(query);
  const filter = { projectId: project._id };

  const [items, total] = await Promise.all([
    JoinRequest.find(filter)
      .populate('requesterId', 'name email department skills')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    JoinRequest.countDocuments(filter),
  ]);

  return { items, pagination: buildPaginationMeta({ total, page, limit }) };
};

export const respondToJoinRequest = async (currentUser, requestId, action) => {
  const joinRequest = await JoinRequest.findById(requestId);
  if (!joinRequest) {
    throw new AppError(404, 'Join request not found');
  }

  const project = await Project.findById(joinRequest.projectId);
  if (!project) {
    throw new AppError(404, 'Project not found');
  }

  assertSameCollege(currentUser, project.collegeId);
  if (project.ownerId.toString() !== currentUser.id) {
    throw new AppError(403, 'Only the project owner can respond to join requests');
  }

  if (joinRequest.status !== JOIN_REQUEST_STATUS.PENDING) {
    throw new AppError(400, 'Join request already processed');
  }

  if (action === 'accept') {
    if (project.members.length >= project.maxMembers) {
      throw new AppError(400, 'Project has reached maximum capacity');
    }
    const alreadyMember = project.members.some(
      (m) => m.userId.toString() === joinRequest.requesterId.toString()
    );
    if (!alreadyMember) {
      project.members.push({ userId: joinRequest.requesterId, role: 'member' });
      await project.save();
    }
    joinRequest.status = JOIN_REQUEST_STATUS.ACCEPTED;
  } else {
    joinRequest.status = JOIN_REQUEST_STATUS.REJECTED;
  }

  await joinRequest.save();
  return joinRequest;
};
