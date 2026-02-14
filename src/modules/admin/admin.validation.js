const { z } = require('zod');

/**
 * Admin Validation Schemas
 */

// Create user schema (Admin only)
const createUserSchema = z.object({
  email: z
    .string()
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long'),
  name: z
    .string()
    .trim()
    .min(1, 'Name cannot be empty')
    .optional(),
  role: z
    .enum(['ADMIN', 'USER'], {
      errorMap: () => ({ message: 'Role must be either ADMIN or USER' }),
    })
    .optional()
    .default('USER'),
});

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
  createUserSchema,
  validate,
};
