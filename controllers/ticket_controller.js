const user = require("../models/user_model.js");
const tickets = require("../models/ticket_mode.js");
const constants = require("../utils/constants.js");
const { randomUUID } = require("crypto");
const { createRedis } = require("../utils/redis_client.js");
const redisClient = createRedis();
require("dotenv").config();

const send_message_to_redis = async (req, engineer, ticket) => {
  const emaillist = [];
  try {
    const useris = await user.findOne({ userid: req.userid });
    if (useris) emaillist.push(useris.email);
  } catch (error) {
    console.log("error while fetching the user object");
  }

  if (engineer) emaillist.push(engineer.email);

  const message = {
    emaillists: emaillist,
    ticketlink: "/crm/api/v1/tickets" + ticket._id
  };

  try {
    await enqueue(message);
    console.log("message sent to redis");
  } catch (error) {
    console.log("error while passing message to redis", error.message);
  }
};

exports.create_ticket = async (req, res) => {
  const ticketobj = {
    title: req.body.title,
    ticket_priority: req.body.ticket_priority,
    description: req.body.description,
    status: req.body.status,
    reporter: req.userid
  };

  const engineer = await user.findOne({
    usertype: constants.usertypes.engineer,
    userstatus: constants.userstatus.approved
  });
  if (engineer) ticketobj.assignee = engineer.userid;

  try {
    const ticket = await tickets.create(ticketobj);
    await send_message_to_redis(req, engineer, ticket);
    return res.status(201).send(ticket);
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error occurred" });
  }
};

exports.updateTicket = async (req, res) => {
  const ticket = await tickets.findOne({ _id: req.params.id });
  const calling_user_details = await user.findOne({ userid: req.userid });

  if (!ticket || !calling_user_details) {
    return res.status(404).send({ message: "ticket or user not found" });
  }

  if (
    ticket.reporter === req.userid ||
    calling_user_details.usertype === constants.usertypes.engineer ||
    calling_user_details.usertype === constants.usertypes.admin
  ) {
    ticket.title = req.body.title !== undefined ? req.body.title : ticket.title;
    ticket.description = req.body.description !== undefined ? req.body.description : ticket.description;
    ticket.ticket_priority = req.body.ticket_priority !== undefined ? req.body.ticket_priority : ticket.ticket_priority;
    ticket.status = req.body.status !== undefined ? req.body.status : ticket.status;
    ticket.assignee = req.body.assignee !== undefined ? req.body.assignee : ticket.assignee;

    const updated_ticket = await ticket.save();
    const engineer = await user.findOne({ userid: ticket.assignee });
    await send_message_to_redis(req, engineer, updated_ticket);

    return res.status(200).send({ updated_ticket, message: "updated" });
  }

  return res.status(400).send({
    message: "ticket can only be updated by owner, engineer and admin"
  });
};

exports.getAllTickets = async (req, res) => {
  const queryObj = {};
  const saveduser = await user.findOne({ userid: req.userid });

  if (!saveduser) return res.status(404).send({ message: "user not found" });
  if (saveduser.usertype === constants.usertypes.customer) {
    queryObj.reporter = saveduser.userid;
  } else if (saveduser.usertype === constants.usertypes.engineer) {
    queryObj.assignee = saveduser.userid;
  }

  const tickets_All = await tickets.find(queryObj);
  return res.status(200).send({ tickets_All });
};

exports.find_tickets_by_id = async (req, res) => {
  const the_ticket = await tickets.findOne({ _id: req.params.id });
  if (!the_ticket) return res.status(404).send({ message: "ticket not found" });

  const saveduser = await user.findOne({ userid: req.userid });
  if (
    saveduser &&
    (saveduser.usertype === constants.usertypes.admin ||
      the_ticket.reporter === req.userid ||
      the_ticket.assignee === req.userid)
  ) {
    return res.status(200).send(the_ticket);
  }

  return res.status(403).send({ message: "unauthorized" });
};

const enqueue = async (payload) => {
  const msg = JSON.stringify({
    id: randomUUID(),
    ts: new Date().toISOString(),
    ...payload
  });
  const len = await redisClient.rpush(process.env.QUEUE_KEY, msg);
  console.log(`producer enqueued ${msg} queue length ${len}`);
};
