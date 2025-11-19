import { RequestHandler } from "express";
import { getArticles, getArticleById, getRelatedArticles, getTopics, searchArticles } from "../data";
import { ArticlesResponse, ArticleResponse, TopicsResponse, SearchResponse } from "@shared/api";

export const listArticles: RequestHandler = (req, res) => {
  const limit = Math.min(parseInt(req.query.limit as string) || 12, 50);
  const page = parseInt(req.query.page as string) || 1;
  const topic = req.query.topic as string | undefined;

  const allArticles = getArticles(1000, 1, topic);
  const paginatedArticles = getArticles(limit, page, topic);

  const response: ArticlesResponse = {
    articles: paginatedArticles,
    total: allArticles.length,
    page,
    limit,
  };

  res.json(response);
};

export const getArticle: RequestHandler = (req, res) => {
  const { id } = req.params;
  const article = getArticleById(id);

  if (!article) {
    res.status(404).json({ error: "Article not found" });
    return;
  }

  const relatedArticles = getRelatedArticles(id, 3);

  const response: ArticleResponse = {
    article: {
      ...article,
      relatedArticles: relatedArticles.map((a) => a.id),
    },
  };

  res.json(response);
};

export const listTopics: RequestHandler = (_req, res) => {
  const response: TopicsResponse = {
    topics: getTopics(),
  };

  res.json(response);
};

export const searchArticles_: RequestHandler = (req, res) => {
  const query = req.query.q as string;

  if (!query) {
    res.status(400).json({ error: "Search query required" });
    return;
  }

  const results = searchArticles(query);

  const response: SearchResponse = {
    results: results.map((a) => ({
      id: a.id,
      title: a.title,
      excerpt: a.excerpt,
      topic: a.topic.name,
      publishedAt: a.publishedAt,
    })),
    total: results.length,
    query,
  };

  res.json(response);
};
