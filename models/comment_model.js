const mongoose = require("mongoose");

const comment_schema = new mongoose.Schema({
  content: { type: String, required: true },
  ticketid: { type: mongoose.SchemaTypes.ObjectId, ref: "tickets", required: true },
  commenterid: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("comments", comment_schema);
