import { useQuery } from "@tanstack/react-query";
import { Article, ArticlesResponse } from "@shared/api";

interface FetchArticlesParams {
  limit?: number;
  page?: number;
  topic?: string;
}

export const useArticles = ({ limit = 12, page = 1, topic }: FetchArticlesParams = {}) => {
  return useQuery({
    queryKey: ["articles", { limit, page, topic }],
    queryFn: async (): Promise<Article[]> => {
      const params = new URLSearchParams();
      params.append("limit", limit.toString());
      params.append("page", page.toString());
      if (topic) params.append("topic", topic);

      const response = await fetch(`/api/articles?${params}`);
      const data = (await response.json()) as ArticlesResponse;
      return data.articles;
    },
  });
};

export const useArticle = (id: string) => {
  return useQuery({
    queryKey: ["article", id],
    queryFn: async () => {
      const response = await fetch(`/api/articles/${id}`);
      if (!response.ok) throw new Error("Failed to fetch article");
      const data = await response.json();
      return data.article as Article;
    },
  });
};
