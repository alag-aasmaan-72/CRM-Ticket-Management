const express = require("express");
const route = express.Router();
const auth_controller = require("../controllers/auth_controller.js");
const validate_user_midd = require("../middlewares/verify_user_request.js");

route.post("/auth/signup", validate_user_midd.validate_user_body_request, auth_controller.signup);
route.post("/auth/signin", auth_controller.signin);

module.exports = route;
