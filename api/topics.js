const { getTopics } = require('./_data');

module.exports = function handler(_req, res) {
  res.status(200).json({ topics: getTopics() });
};
