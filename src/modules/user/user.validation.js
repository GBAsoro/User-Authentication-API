const { z } = require('zod');

/**
 * User Validation Schemas
 */

// Update user schema
const updateUserSchema = z.object({
  email: z
    .string()
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim()
    .optional(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long')
    .optional(),
  name: z
    .string()
    .trim()
    .min(1, 'Name cannot be empty')
    .optional(),
}).refine(
  (data) => data.email || data.password || data.name,
  {
    message: 'At least one field (email, password, or name) must be provided',
  }
);

/**
 * Middleware to validate request body with Zod schema
 * @param {z.ZodSchema} schema - Zod schema to validate against
 */
const validate = (schema) => {
  return (req, res, next) => {
    try {
      const validated = schema.parse(req.body);
      req.body = validated;
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const validationError = new Error('Validation failed');
        validationError.type = 'validation';
        validationError.errors = error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message,
        }));
        return next(validationError);
      }
      next(error);
    }
  };
};

module.exports = {
  updateUserSchema,
  validate,
};
