import * as eventService from '../services/event.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const createEvent = async (req, res) => {
  const event = await eventService.createEvent(req.user, req.body);
  return sendSuccess(res, { statusCode: 201, message: 'Event created', data: { event } });
};

export const listEvents = async (req, res) => {
  const data = await eventService.listEvents(req.user, req.query);
  return sendSuccess(res, { statusCode: 200, message: 'Events fetched', data });
};

export const getEventById = async (req, res) => {
  const event = await eventService.getEventById(req.user, req.params.id);
  return sendSuccess(res, { statusCode: 200, message: 'Event fetched', data: { event } });
};

export const registerForEvent = async (req, res) => {
  const data = await eventService.registerForEvent(req.user, req.params.id);
  return sendSuccess(res, { statusCode: 200, message: 'Registered for event', data });
};

export const unregisterFromEvent = async (req, res) => {
  const data = await eventService.unregisterFromEvent(req.user, req.params.id);
  return sendSuccess(res, { statusCode: 200, message: 'Unregistered from event', data });
};
