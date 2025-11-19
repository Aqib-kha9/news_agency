import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ArticleCard } from "@/components/ArticleCard";
import { useArticle } from "@/hooks/useArticles";
import { Article as ArticleType } from "@shared/api";
import { Calendar, Clock, User, Share2, Bookmark, Volume2, ArrowLeft } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function Article() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: article, isLoading, error } = useArticle(id || "");
  const [relatedArticles, setRelatedArticles] = useState<ArticleType[]>([]);
  const [readingProgress, setReadingProgress] = useState(0);
  const { setReadingProgress: saveReadingProgress } = useTheme();

  // Fetch related articles
  useEffect(() => {
    if (!article?.relatedArticles) return;

    const fetchRelated = async () => {
      const related = await Promise.all(
        article.relatedArticles!.map((articleId) =>
          fetch(`/api/articles/${articleId}`).then((r) => r.json())
        )
      );
      setRelatedArticles(related.map((r) => r.article));
    };

    fetchRelated();
  }, [article?.relatedArticles]);

  // Track reading progress
  useEffect(() => {
    if (!id) return;

    const handleScroll = () => {
      const element = document.documentElement;
      const windowHeight = element.clientHeight;
      const scrollHeight = element.scrollHeight;
      const scrolled = (window.scrollY / (scrollHeight - windowHeight)) * 100;
      setReadingProgress(Math.round(scrolled));
      saveReadingProgress(id, Math.round(scrolled));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [id, saveReadingProgress]);

  if (isLoading) {
    return (
      <Layout>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-8 animate-pulse">
            <div className="h-96 bg-muted rounded-lg" />
            <div className="space-y-4">
              <div className="h-8 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-full" />
              <div className="h-4 bg-muted rounded w-5/6" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !article) {
    return (
      <Layout>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-3xl font-bold mb-4">Article not found</h1>
          <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-medium transition-all hover:border-accent hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
        </div>
      </Layout>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  };

  return (
    <Layout>
      {/* Reading Progress Bar */}
      <div className="fixed top-16 left-0 h-1 bg-accent transition-all duration-300 z-30" style={{ width: `${readingProgress}%` }} />

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        {/* Hero Image */}
        <div className="mb-8 overflow-hidden rounded-lg border border-border/50">
          <img
            src={article.heroImage}
            alt={article.title}
            className="h-96 w-full object-cover"
          />
        </div>

        {/* Header */}
        <div className="mb-8 space-y-4">
          <div className="inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-background">
            {article.topic.name}
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
            {article.title}
          </h1>

          <p className="text-lg text-muted-foreground">
            {article.excerpt}
          </p>

          {/* Author & Meta */}
          <div className="flex flex-col gap-4 border-t border-b border-border/50 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{article.author.name}</p>
                <p className="text-sm text-muted-foreground">{article.author.bio}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                {formatDate(article.publishedAt)}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {article.readingTime} min
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex gap-3 pt-4">
            <button className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-all hover:border-accent hover:text-accent">
              <Share2 className="h-4 w-4" />
              <span className="hidden sm:inline">Share</span>
            </button>
            <button className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-all hover:border-accent hover:text-accent">
              <Bookmark className="h-4 w-4" />
              <span className="hidden sm:inline">Save</span>
            </button>
            <button className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-all hover:border-accent hover:text-accent">
              <Volume2 className="h-4 w-4" />
              <span className="hidden sm:inline">Listen</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-sm sm:prose dark:prose-invert max-w-none mb-16">
          <div
            dangerouslySetInnerHTML={{ __html: article.content }}
            className="space-y-4 leading-relaxed"
          />
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="border-t border-border/50 pt-12">
            <h2 className="mb-8 text-2xl font-bold">Related Articles</h2>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
              {relatedArticles.map((related) => (
                <ArticleCard key={related.id} article={related} />
              ))}
            </div>
          </div>
        )}
      </article>
    </Layout>
  );
}
