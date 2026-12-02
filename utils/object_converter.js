exports.userResponse = (users) => {
  const userResult = [];
  users.forEach((user) => {
    userResult.push({
      name: user.name,
      email: user.email,
      usertype: user.usertype,
      userstatus: user.userstatus
    });
  });
  return userResult;
};
