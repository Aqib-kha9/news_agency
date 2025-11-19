import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "@/components/Layout";
import { Hero } from "@/components/Hero";
import { ArticleCard } from "@/components/ArticleCard";
import { TopicRail } from "@/components/TopicRail";
import { HeroSkeleton, ArticleCardSkeleton } from "@/components/SkeletonLoader";
import { Article, Topic, ArticlesResponse, TopicsResponse } from "@shared/api";

export default function Home() {
  const [page, setPage] = useState(1);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [allArticles, setAllArticles] = useState<Article[]>([]);

  // Fetch topics
  const { data: topics = [] } = useQuery({
    queryKey: ["topics"],
    queryFn: async (): Promise<Topic[]> => {
      const response = await fetch("/api/topics");
      if (!response.ok) throw new Error("Failed to fetch topics");
      const data = (await response.json()) as TopicsResponse;
      return data.topics;
    },
    staleTime: 1000 * 60 * 5,
  });

  // Fetch articles
  const { data: articlesData, isLoading } = useQuery({
    queryKey: ["articles", { page, topic: selectedTopic }],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.append("limit", "12");
      params.append("page", page.toString());
      if (selectedTopic) params.append("topic", selectedTopic);

      const response = await fetch(`/api/articles?${params}`);
      if (!response.ok) throw new Error("Failed to fetch articles");
      const data = (await response.json()) as ArticlesResponse;
      return data;
    },
  });

  // Update articles on page change
  useEffect(() => {
    if (articlesData) {
      if (page === 1) {
        setAllArticles(articlesData.articles);
      } else {
        setAllArticles((prev) => [...prev, ...articlesData.articles]);
      }
    }
  }, [articlesData, page]);

  // Reset to page 1 when topic changes
  useEffect(() => {
    setPage(1);
    setAllArticles([]);
  }, [selectedTopic]);

  const featuredArticle = allArticles[0];
  const regularArticles = allArticles.slice(1);

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        {isLoading && !featuredArticle ? (
          <HeroSkeleton />
        ) : featuredArticle ? (
          <Hero article={featuredArticle} className="mb-12" />
        ) : null}

        {/* Topic Rail */}
        {topics.length > 0 && <TopicRail topics={topics} />}

        {/* Articles Grid */}
        <div className="mt-12">
          <h2 className="mb-8 text-2xl font-bold">Latest News</h2>
          {isLoading && page === 1 && allArticles.length === 0 ? (
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <ArticleCardSkeleton key={i} />
              ))}
            </div>
          ) : regularArticles.length > 0 ? (
            <>
              <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {regularArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>

              {/* Load More / Pagination */}
              {articlesData && regularArticles.length < articlesData.total && (
                <div className="mt-12 flex justify-center">
                  <button
                    onClick={() => setPage((p) => p + 1)}
                    disabled={isLoading}
                    className="rounded-lg border border-border px-8 py-3 font-medium transition-all hover:border-accent hover:text-accent disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? "Loading..." : "Load More"}
                  </button>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </Layout>
  );
}
