import Event from '../models/Event.model.js';
import { ROLES } from '../constants/roles.js';
import { AppError } from '../utils/AppError.js';
import { assertSameCollege } from '../middleware/auth.middleware.js';
import { buildPaginationMeta, getPaginationParams } from '../utils/pagination.js';

export const createEvent = async (currentUser, payload) => {
  return Event.create({
    ...payload,
    collegeId: currentUser.collegeId,
    organizerId: currentUser.id,
  });
};

export const listEvents = async (currentUser, query = {}) => {
  const { page, limit, skip } = getPaginationParams(query);
  const filter = {
    collegeId:
      currentUser.role === ROLES.SUPER_ADMIN && query.collegeId
        ? query.collegeId
        : currentUser.collegeId,
  };

  if (query.upcoming === 'true') {
    filter.startsAt = { $gte: new Date() };
  }

  const [items, total] = await Promise.all([
    Event.find(filter)
      .populate('organizerId', 'name department')
      .sort({ startsAt: 1 })
      .skip(skip)
      .limit(limit),
    Event.countDocuments(filter),
  ]);

  return { items, pagination: buildPaginationMeta({ total, page, limit }) };
};

export const getEventById = async (currentUser, eventId) => {
  const event = await Event.findById(eventId).populate('organizerId', 'name department');
  if (!event) {
    throw new AppError(404, 'Event not found');
  }
  assertSameCollege(currentUser, event.collegeId);
  return event;
};

export const registerForEvent = async (currentUser, eventId) => {
  const event = await Event.findById(eventId);
  if (!event) {
    throw new AppError(404, 'Event not found');
  }
  assertSameCollege(currentUser, event.collegeId);

  const alreadyRegistered = event.attendees.some(
    (id) => id.toString() === currentUser.id
  );
  if (alreadyRegistered) {
    throw new AppError(409, 'Already registered for this event');
  }

  if (event.attendees.length >= event.capacity) {
    throw new AppError(400, 'Event has reached capacity');
  }

  event.attendees.push(currentUser.id);
  await event.save();

  return { attendeesCount: event.attendees.length };
};

export const unregisterFromEvent = async (currentUser, eventId) => {
  const event = await Event.findById(eventId);
  if (!event) {
    throw new AppError(404, 'Event not found');
  }
  assertSameCollege(currentUser, event.collegeId);

  event.attendees = event.attendees.filter((id) => id.toString() !== currentUser.id);
  await event.save();

  return { attendeesCount: event.attendees.length };
};
