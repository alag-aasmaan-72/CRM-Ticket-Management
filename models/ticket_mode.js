const mongoose = require("mongoose");
const constants = require("../utils/constants.js");

const ticket_schema = new mongoose.Schema({
  title: { type: String, required: true },
  ticket_priority: { type: String, required: true, default: 4 },
  description: { type: String, required: true },
  status: { type: String, required: true, default: constants.ticket_statuses.open },
  reporter: { type: String, required: true },
  assignee: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("tickets", ticket_schema);
