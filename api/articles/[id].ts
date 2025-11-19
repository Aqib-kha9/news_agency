import { getArticleById, getRelatedArticles } from "../../server/data";

export default function handler(req: any, res: any) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end("Method Not Allowed");
  }

  // Vercel uses file name [id] and passes `req.query.id`
  const { id } = req.query || {};
  if (!id) {
    return res.status(400).json({ error: "Article id required" });
  }

  const article = getArticleById(id as string);

  if (!article) {
    return res.status(404).json({ error: "Article not found" });
  }

  const related = getRelatedArticles(id as string, 3);

  const response = {
    article: {
      ...article,
      relatedArticles: related.map((a) => a.id),
    },
  };

  res.status(200).json(response);
}
