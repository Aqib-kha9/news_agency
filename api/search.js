const { searchArticles } = require('./_data');

module.exports = function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end('Method Not Allowed');
  }

  const q = req.query?.q;
  if (!q) return res.status(400).json({ error: 'Search query required' });

  const results = searchArticles(q);
  res.status(200).json({ results: results.map((a) => ({ id: a.id, title: a.title, excerpt: a.excerpt, topic: a.topic.name, publishedAt: a.publishedAt })), total: results.length, query: q });
};
