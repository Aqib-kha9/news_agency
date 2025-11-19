const { getArticles } = require('../_data');

module.exports = function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end('Method Not Allowed');
  }

  const limit = Math.min(parseInt(req.query?.limit || req.query?.limit || '12') || 12, 50);
  const page = parseInt(req.query?.page || '1') || 1;
  const topic = req.query?.topic;

  const allArticles = getArticles(1000, 1, topic);
  const paginatedArticles = getArticles(limit, page, topic);

  const response = {
    articles: paginatedArticles,
    total: allArticles.length,
    page,
    limit,
  };

  res.status(200).json(response);
};
