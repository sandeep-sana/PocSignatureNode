const User = require('../schema/user');

async function findByUsername(username) {
  return await User.findOne({ username }).select('username password role');
}

async function createUser(data) {
  const user = new User(data);
  return await user.save();
}

module.exports = {
  findByUsername,
  createUser,
};
