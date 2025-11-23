const constants = require("../constants");

const handleError = (err, req, res, next) => {
  const statusCode =
    res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  switch (statusCode) {
    case constants.BAD_REQUEST:
      res.json({ title: "Bad Request", message: err.message });
      break;
    case constants.FORBIDDEN:
      res.json({ title: "No Access", message: err.message });
      break;
    case constants.NOT_FOUND:
      res.json({ title: "Not Found", message: err.message });
      break;
    case constants.SERVER_ERROR:
      res.json({ title: "Server Error", message: err.message });
      break;
    case constants.UNAUTHORIZED:
      res.json({ title: "Login Required", message: err.message });
      break;
    default:
      break;
  }
};

module.exports = handleError;
