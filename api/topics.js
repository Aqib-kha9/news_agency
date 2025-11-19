import { getTopics } from './_data.js';

export default function handler(_req, res) {
  res.status(200).json({ topics: getTopics() });
}
