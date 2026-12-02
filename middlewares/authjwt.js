const jwt = require("jsonwebtoken");
const user = require("../models/user_model.js");

exports.verifytoken = async (req, res, next) => {
  const token = req.headers["acc"];
  if (!token) {
    return res.status(403).send({ message: "no token provided" });
  }

  jwt.verify(token, process.env.secret, (error, decoded) => {
    if (error) return res.status(401).send({ message: "unauthorized" });
    req.userid = decoded.id;
    next();
  });
};

exports.isADMIN = async (req, res, next) => {
  const foundUser = await user.findOne({ userid: req.userid });
  if (!foundUser || foundUser.usertype !== "ADMIN") {
    return res.status(403).send({ message: "you are not admin" });
  }
  next();
};
