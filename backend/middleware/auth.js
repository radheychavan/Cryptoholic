const jwt = require("jsonwebtoken");
module.exports = (req, res, next) => {
  const token = req.header("token");

  console.log("TOKEN RECEIVED:", token);

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  try {
    const payload = jwt.verify(token, "secretkey");

    console.log("PAYLOAD:", payload);

    req.user = payload.id;
    next();
  } catch (err) {
    console.log("JWT ERROR:", err.message);

    return res.status(401).json({
      message: "Invalid Token",
    });
  }
};