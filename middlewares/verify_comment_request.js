const tickets = require("../models/ticket_mode.js");

exports.validate_ticket_id = async (req, res, next) => {
  const ticket = await tickets.findOne({ _id: req.params.id });
  if (!ticket) {
    return res.status(400).send({ message: "provide valid ticket id" });
  }
  next();
};

exports.validate_comment_request_body = async (req, res, next) => {
  if (!req.params.id) {
    return res.status(400).send({ message: "ticket id is not present" });
  }

  const ticket = await tickets.findOne({ _id: req.params.id });
  if (!ticket) {
    return res.status(400).send({ message: "wrong ticket id is passed" });
  }

  if (!req.body.content) {
    return res.status(400).send({ message: "content is not provided" });
  }
  next();
};
