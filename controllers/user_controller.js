const user = require("../models/user_model.js");
const objectconverter = require("../utils/object_converter.js");

exports.findall = async (req, res) => {
  const query = {};
  if (req.query.userstatus) query.userstatus = req.query.userstatus;
  if (req.query.usertype) query.usertype = req.query.usertype;

  const allUsers = await user.find(query);
  return res.status(200).send(objectconverter.userResponse(allUsers));
};

exports.find_by_id = async (req, res) => {
  const foundUsers = await user.find({ userid: req.params.id });
  if (foundUsers.length) {
    return res.send(objectconverter.userResponse(foundUsers));
  }
  return res.send({ message: "no user present with this id" });
};

exports.update = async (req, res) => {
  try {
    await user.findOneAndUpdate(
      { userid: req.params.id },
      { userstatus: req.body.userstatus, usertype: req.body.usertype }
    ).exec();

    return res.status(200).send({ message: "user record has been updated" });
  } catch (error) {
    return res.status(500).send({ message: "some error occurred" });
  }
};
