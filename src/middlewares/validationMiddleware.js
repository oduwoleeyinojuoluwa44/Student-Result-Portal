/**
 * Generic request validation middleware using Joi.  Pass in a Joi schema
 * and specify which part of the request to validate (defaults to `body`).
 * If validation fails, a 400 Bad Request response is returned with the
 * validation message.
 */
function validate(schema, property = 'body') {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property]);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    req[property] = value;
    next();
  };
}

module.exports = validate;