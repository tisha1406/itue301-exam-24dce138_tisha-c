
const requestLogger = (req, res, next) => {
  // Record request start time
  const startTime = Date.now();

  // Execute when response is completed
  res.on("finish", () => {
    const responseTime = Date.now() - startTime;

    console.log(
      `[${req.method}] [${req.originalUrl}] [${res.statusCode}] [${responseTime} ms]`
    );
  });

  next();
};

module.exports = requestLogger;
