const { getArticleById, getRelatedArticles } = require('../_data');

module.exports = function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end('Method Not Allowed');
  }

  const id = req.query?.id || req.query?.slug || req.query?.path?.[0];
  if (!id) return res.status(400).json({ error: 'Article id required' });

  const article = getArticleById(id);
  if (!article) return res.status(404).json({ error: 'Article not found' });

  const related = getRelatedArticles(id, 3);

  res.status(200).json({ article: { ...article, relatedArticles: related.map((a) => a.id) } });
};
