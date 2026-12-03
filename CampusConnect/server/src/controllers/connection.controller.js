import * as connectionService from '../services/connection.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const sendRequest = async (req, res) => {
  const connection = await connectionService.sendRequest(req.user, req.params.recipientId);
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Connection request sent',
    data: { connection },
  });
};

export const respondToRequest = async (req, res) => {
  const connection = await connectionService.respondToRequest(
    req.user,
    req.params.id,
    req.body.action
  );
  return sendSuccess(res, {
    statusCode: 200,
    message: `Connection request ${req.body.action}ed`,
    data: { connection },
  });
};

export const listConnections = async (req, res) => {
  const data = await connectionService.listConnections(req.user, req.query);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Connections fetched',
    data,
  });
};

export const listIncomingRequests = async (req, res) => {
  const data = await connectionService.listIncomingRequests(req.user, req.query);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Incoming connection requests fetched',
    data,
  });
};

export const removeConnection = async (req, res) => {
  await connectionService.removeConnection(req.user, req.params.id);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Connection removed',
    data: null,
  });
};
