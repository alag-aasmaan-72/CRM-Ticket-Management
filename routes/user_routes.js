const express = require("express");
const route = express.Router();
const userCount = require("../controllers/user_controller.js");
const jwt_auth = require("../middlewares/authjwt.js");
const verify = require("../middlewares/verify_user_request.js");

route.get("/users", jwt_auth.verifytoken, jwt_auth.isADMIN, userCount.findall);
route.get("/users/:id", jwt_auth.verifytoken, jwt_auth.isADMIN, userCount.find_by_id);
route.put("/users/:id", jwt_auth.verifytoken, jwt_auth.isADMIN, verify.validate_usertype_and_userstatus, userCount.update);

module.exports = route;
