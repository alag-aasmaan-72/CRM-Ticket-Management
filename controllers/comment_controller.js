const comments = require("../models/comment_model.js");

exports.createComment = async (req, res) => {
  const commentObj = {
    content: req.body.content,
    ticketid: req.params.id,
    commenterid: req.userid
  };

  try {
    const comment = await comments.create(commentObj);
    return res.status(200).send(comment);
  } catch (error) {
    console.error("Error creating comment:", error.message);
    return res.status(500).send({ message: "internal server error" });
  }
};

exports.fetch_comments = async (req, res) => {
  try {
    const commentList = await comments.find({ ticketid: req.params.id });
    return res.status(200).send(commentList);
  } catch (error) {
    return res.status(500).send({ message: "server error" });
  }
};
