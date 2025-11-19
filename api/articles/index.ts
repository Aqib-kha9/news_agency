import { getArticles } from "../../server/data";

export default function handler(req: any, res: any) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end("Method Not Allowed");
  }

  const limit = Math.min(parseInt(req.query?.limit as any) || 12, 50);
  const page = parseInt(req.query?.page as any) || 1;
  const topic = req.query?.topic as string | undefined;

  const allArticles = getArticles(1000, 1, topic);
  const paginatedArticles = getArticles(limit, page, topic);

  const response = {
    articles: paginatedArticles,
    total: allArticles.length,
    page,
    limit,
  };

  res.status(200).json(response);
}
