const express = require("express");
const route = express.Router();
const jwt_auth = require("../middlewares/authjwt.js");
const ticketcontroller = require("../controllers/ticket_controller.js");
const comment_midd = require("../middlewares/verify_comment_request.js");
const comment_control = require("../controllers/comment_controller.js");
const validate_tickets_body = require("../middlewares/verify_ticket_request_body.js");

route.post("/tickets", jwt_auth.verifytoken, validate_tickets_body.validate_ticket_body, ticketcontroller.create_ticket);
route.put("/tickets/:id", jwt_auth.verifytoken, validate_tickets_body.validate_ticket_status, ticketcontroller.updateTicket);
route.get("/tickets", jwt_auth.verifytoken, ticketcontroller.getAllTickets);
route.get("/tickets/:id", jwt_auth.verifytoken, ticketcontroller.find_tickets_by_id);
route.post("/tickets/comments/:id", jwt_auth.verifytoken, comment_midd.validate_comment_request_body, comment_control.createComment);
route.get("/tickets/comments/:id", jwt_auth.verifytoken, comment_midd.validate_ticket_id, comment_control.fetch_comments);

module.exports = route;
