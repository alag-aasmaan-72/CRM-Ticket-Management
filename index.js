const express = require("express");
const app = express();
require("dotenv").config();
const mongoose = require("mongoose");
const user = require("./models/user_model.js");
const bcrypt = require("bcrypt");
const auth_route = require("./routes/auth_route.js");
const user_route = require("./routes/user_routes.js");
const ticket_route = require("./routes/ticket_route.js");

app.use(express.json());

async function connectDatabase() {
  try {
    await mongoose.connect(process.env.the_url);
    console.log("MongoDB connected");

    // Create an initial admin only when credentials are explicitly configured.
    const { ADMIN_NAME, ADMIN_USERID, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (ADMIN_NAME && ADMIN_USERID && ADMIN_EMAIL && ADMIN_PASSWORD) {
      const existingAdmin = await user.findOne({ userid: ADMIN_USERID });
      if (!existingAdmin) {
        await user.create({
          name: ADMIN_NAME,
          userid: ADMIN_USERID,
          email: ADMIN_EMAIL,
          usertype: "ADMIN",
          password: bcrypt.hashSync(ADMIN_PASSWORD, 8)
        });
        console.log("Initial admin account created");
      }
    }
  } catch (error) {
    console.error("Database connection/startup error:", error.message);
    process.exit(1);
  }
}

app.use("/crm/api/v1", auth_route);
app.use("/crm/api/v1", user_route);
app.use("/crm/api/v1", ticket_route);

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Server listening on port ${port}`));
connectDatabase();
