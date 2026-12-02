const constants = require("../utils/constants");

exports.validate_ticket_body = (req, res, next) => {
  if (!req.body.title) {
    return res.status(400).send({ message: "title is absent" });
  }
  if (!req.body.description) {
    return res.status(400).send({ message: "no description is provided" });
  }
  next();
};

exports.validate_ticket_status = (req, res, next) => {
  const status = req.body.status;
  const status_types = [
    constants.ticket_statuses.blocked,
    constants.ticket_statuses.closed,
    constants.ticket_statuses.open
  ];
  if (status && !status_types.includes(status)) {
    return res.status(400).send({ message: "status passed is not correct" });
  }
  next();
};
