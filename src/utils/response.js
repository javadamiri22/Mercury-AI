function success(res, data = null, message = "Success", status = 200) {
  return res.status(status).json({
    success: true,
    message,
    timestamp: new Date().toISOString(),
    data,
  });
}

function error(res, message = "Internal Server Error", status = 500) {
  return res.status(status).json({
    success: false,
    message,
    timestamp: new Date().toISOString(),
  });
}

module.exports = {
  success,
  error,
};