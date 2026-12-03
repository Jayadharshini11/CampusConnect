import * as messageService from '../services/message.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const sendMessage = async (req, res) => {
  const message = await messageService.sendMessage(req.user, req.body);
  return sendSuccess(res, { statusCode: 201, message: 'Message sent', data: { message } });
};

export const getConversation = async (req, res) => {
  const data = await messageService.getConversation(req.user, req.params.userId, req.query);
  return sendSuccess(res, { statusCode: 200, message: 'Conversation fetched', data });
};
