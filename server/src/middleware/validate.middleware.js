import { AppError } from '../utils/AppError.js';

export const validate = (schema) => (req, _res, next) => {
  const result = schema.safeParse({
    body: req.body,
    query: req.query,
    params: req.params,
  });

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
    return next(new AppError(400, 'Validation failed', errors));
  }

  if (result.data.body !== undefined) {
    req.body = result.data.body;
  }
  if (result.data.params !== undefined) {
    Object.assign(req.params, result.data.params);
  }
  return next();
};
