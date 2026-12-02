const bcrypt = require("bcrypt");
const user = require("../models/user_model.js");
const constants = require("../utils/constants.js");
const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.signup = async (req, res) => {
  let userstatus;
  if (!req.body.usertype || req.body.usertype === constants.usertypes.customer) {
    userstatus = constants.userstatus.approved;
  } else {
    userstatus = constants.userstatus.pending;
  }

  const userobj = {
    name: req.body.name,
    userid: req.body.userid,
    email: req.body.email,
    usertype: req.body.usertype,
    password: bcrypt.hashSync(req.body.password, 8),
    userstatus
  };

  try {
    const usercreated = await user.create(userobj);
    return res.status(201).send({
      name: usercreated.name,
      email: usercreated.email,
      usertype: usercreated.usertype,
      userstatus: usercreated.userstatus,
      createdAt: usercreated.createdAt,
      updatedAt: usercreated.updatedAt
    });
  } catch (error) {
    console.error(error);
    return res.status(400).send({ message: "error occurred" });
  }
};

exports.signin = async (req, res) => {
  const userfind = await user.findOne({ userid: req.body.userid });
  if (!userfind) {
    return res.status(400).send({ message: "no user exists with this id" });
  }

  if (userfind.lockUntil && userfind.lockUntil > Date.now()) {
    return res.status(423).send({
      message: "Account is locked. Try again later.",
      lockUntil: userfind.lockUntil
    });
  }

  if (userfind.lockUntil && userfind.lockUntil <= Date.now()) {
    userfind.failedLoginAttempts = 0;
    userfind.lockUntil = null;
    userfind.isLocked = false;
  }

  if (userfind.userstatus !== constants.userstatus.approved) {
    return res.status(400).send({ message: "user is not approved; login is not allowed" });
  }

  const passwordIsValid = bcrypt.compareSync(req.body.password, userfind.password);
  if (!passwordIsValid) {
    userfind.failedLoginAttempts += 1;
    if (userfind.failedLoginAttempts > 3) {
      userfind.isLocked = true;
      userfind.lockUntil = new Date(Date.now() + 60 * 1000);
      await userfind.save();
      return res.status(423).send({ message: "Too many failed attempts. Account locked." });
    }

    await userfind.save();
    return res.status(401).send({
      message: "invalid password",
      remainingAttempts: 3 - userfind.failedLoginAttempts
    });
  }

  const token = jwt.sign({ id: userfind.userid }, process.env.secret, { expiresIn: 600 });
  return res.status(200).send({ name: userfind.name, accessToken: token });
};
