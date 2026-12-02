const mongoose = require("mongoose");
const constants = require("../utils/constants.js");

const user_schema = new mongoose.Schema({
  name: { type: String, required: true },
  userid: { type: String, required: true, unique: true },
  password: { type: String, required: true, minLength: 7 },
  email: { type: String, required: true, minLength: 7, unique: true, lowercase: true },
  usertype: {
    type: String,
    enum: [constants.usertypes.customer, constants.usertypes.admin, constants.usertypes.engineer],
    required: true,
    default: constants.usertypes.customer
  },
  userstatus: {
    type: String,
    enum: [constants.userstatus.approved, constants.userstatus.pending, constants.userstatus.blocked],
    required: true,
    default: constants.userstatus.approved
  },
  failedLoginAttempts: { type: Number, default: 0 },
  lockUntil: { type: Date, default: null },
  isLocked: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("user", user_schema);
