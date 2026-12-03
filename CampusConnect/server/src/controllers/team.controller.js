import * as teamService from '../services/team.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const createTeam = async (req, res) => {
  const team = await teamService.createTeam(req.user, req.body);
  return sendSuccess(res, { statusCode: 201, message: 'Team created', data: { team } });
};

export const listTeams = async (req, res) => {
  const data = await teamService.listTeams(req.user, req.query);
  return sendSuccess(res, { statusCode: 200, message: 'Teams fetched', data });
};

export const getTeamById = async (req, res) => {
  const team = await teamService.getTeamById(req.user, req.params.id);
  return sendSuccess(res, { statusCode: 200, message: 'Team fetched', data: { team } });
};

export const addMember = async (req, res) => {
  const team = await teamService.addMember(req.user, req.params.id, req.body);
  return sendSuccess(res, { statusCode: 200, message: 'Member added', data: { team } });
};

export const removeMember = async (req, res) => {
  const team = await teamService.removeMember(req.user, req.params.id, req.params.userId);
  return sendSuccess(res, { statusCode: 200, message: 'Member removed', data: { team } });
};
