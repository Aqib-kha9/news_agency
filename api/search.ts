import { searchArticles } from "./../server/data";

export default function handler(req: any, res: any) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end("Method Not Allowed");
  }

  const q = req.query?.q as string | undefined;
  if (!q) {
    return res.status(400).json({ error: "Search query required" });
  }

  const results = searchArticles(q);

  const response = {
    results: results.map((a) => ({
      id: a.id,
      title: a.title,
      excerpt: a.excerpt,
      topic: a.topic.name,
      publishedAt: a.publishedAt,
    })),
    total: results.length,
    query: q,
  };

  res.status(200).json(response);
}
