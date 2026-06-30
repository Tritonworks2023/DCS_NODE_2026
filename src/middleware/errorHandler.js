// errorHandler

const utils = require("../utils/errorresponse");

const errorHandler = (err, req, res, next) => {
  let errorResponse = {
    Code: 500,
    errorMessage: "Internal Server Error",
  };

  if (err.errors) {
    errorResponse = {
      Code: err.status || 400,
      errorMessage: "Invalid Request Body",
    };
  } else {
    errorResponse = {
      ...utils.errorResponse(err.message),
      status: "Failure",
      Data: {},
    };
  }
  res.status(errorResponse.Code).json(errorResponse);
};

module.exports = { errorHandler };
