const user = require("../models/user_model.js");
const constants = require("../utils/constants.js");

exports.validate_user_body_request = async (req, res, next) => {
  if (!req.body.name) return res.status(400).send({ message: "fill the name" });
  if (!req.body.userid) return res.status(400).send({ message: "fill the userid" });
  if (!req.body.password) return res.status(400).send({ message: "fill the password" });

  const find_user = await user.findOne({ userid: req.body.userid });
  if (find_user) {
    return res.status(400).send({ message: "this userid is already available" });
  }

  if (!req.body.email) return res.status(400).send({ message: "fill the email id" });
  const find_user_email = await user.findOne({ email: req.body.email });
  if (find_user_email) {
    return res.status(400).send({ message: "this email is already available" });
  }

  const possible_user_types = [
    constants.usertypes.customer,
    constants.usertypes.admin,
    constants.usertypes.engineer
  ];
  if (req.body.usertype && !possible_user_types.includes(req.body.usertype)) {
    return res.status(400).send({ message: "usertype passed is not valid" });
  }
  next();
};

exports.validate_usertype_and_userstatus = (req, res, next) => {
  const possible_user_types = [
    constants.usertypes.customer,
    constants.usertypes.admin,
    constants.usertypes.engineer
  ];
  if (req.body.usertype && !possible_user_types.includes(req.body.usertype)) {
    return res.status(400).send({ message: "usertype provided is not valid" });
  }

  const possible_user_status = [
    constants.userstatus.approved,
    constants.userstatus.blocked,
    constants.userstatus.pending
  ];
  if (req.body.userstatus && !possible_user_status.includes(req.body.userstatus)) {
    return res.status(400).send({ message: "userstatus provided is invalid" });
  }
  next();
};
