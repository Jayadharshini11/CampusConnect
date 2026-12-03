import Team from '../models/Team.model.js';
import Project from '../models/Project.model.js';
import User from '../models/User.model.js';
import { ROLES } from '../constants/roles.js';
import { AppError } from '../utils/AppError.js';
import { assertSameCollege } from '../middleware/auth.middleware.js';
import { buildPaginationMeta, getPaginationParams } from '../utils/pagination.js';

export const createTeam = async (currentUser, payload) => {
  if (payload.projectId) {
    const project = await Project.findById(payload.projectId);
    if (!project) throw new AppError(404, 'Project not found');
    assertSameCollege(currentUser, project.collegeId);
  }

  return Team.create({
    ...payload,
    collegeId: currentUser.collegeId,
    leaderId: currentUser.id,
    members: [{ userId: currentUser.id, role: 'leader' }],
  });
};

export const listTeams = async (currentUser, query = {}) => {
  const { page, limit, skip } = getPaginationParams(query);
  const filter = {
    collegeId:
      currentUser.role === ROLES.SUPER_ADMIN && query.collegeId
        ? query.collegeId
        : currentUser.collegeId,
  };

  const [items, total] = await Promise.all([
    Team.find(filter)
      .populate('leaderId', 'name email department')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Team.countDocuments(filter),
  ]);

  return { items, pagination: buildPaginationMeta({ total, page, limit }) };
};

export const getTeamById = async (currentUser, teamId) => {
  const team = await Team.findById(teamId)
    .populate('leaderId', 'name email department')
    .populate('members.userId', 'name email department skills');

  if (!team) {
    throw new AppError(404, 'Team not found');
  }

  assertSameCollege(currentUser, team.collegeId);
  return team;
};

export const addMember = async (currentUser, teamId, { userId, role = 'member' }) => {
  const team = await Team.findById(teamId);
  if (!team) {
    throw new AppError(404, 'Team not found');
  }

  assertSameCollege(currentUser, team.collegeId);
  if (team.leaderId.toString() !== currentUser.id) {
    throw new AppError(403, 'Only the team leader can add members');
  }

  const targetUser = await User.findById(userId);
  if (!targetUser || !targetUser.isActive || targetUser.isSuspended) {
    throw new AppError(404, 'User not found');
  }
  assertSameCollege(currentUser, targetUser.collegeId);

  const exists = team.members.some((m) => m.userId.toString() === userId);
  if (exists) {
    throw new AppError(409, 'User is already a team member');
  }

  team.members.push({ userId, role });
  await team.save();
  return team;
};

export const removeMember = async (currentUser, teamId, targetUserId) => {
  const team = await Team.findById(teamId);
  if (!team) {
    throw new AppError(404, 'Team not found');
  }

  assertSameCollege(currentUser, team.collegeId);

  const isLeader = team.leaderId.toString() === currentUser.id;
  const isSelf = currentUser.id === targetUserId;

  if (!isLeader && !isSelf) {
    throw new AppError(403, 'Not authorized to remove this member');
  }

  if (targetUserId === team.leaderId.toString()) {
    throw new AppError(400, 'Team leader cannot be removed from the team');
  }

  const before = team.members.length;
  team.members = team.members.filter((m) => m.userId.toString() !== targetUserId);
  if (team.members.length === before) {
    throw new AppError(404, 'Member not found in team');
  }

  await team.save();
  return team;
};
