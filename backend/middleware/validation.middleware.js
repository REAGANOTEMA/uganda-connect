// simplistic validation middleware placeholder
export default function validationMiddleware(rules) {
  return (req, res, next) => {
    // run through rules and reject if any fail
    // this is a stub – integrate with express-validator or Joi
    next();
  };
}
