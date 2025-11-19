import React from "react";
import { Link } from "react-router-dom";
import { Article } from "@shared/api";
import { Calendar, Clock, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
  variant?: "compact" | "featured";
  className?: string;
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

export const ArticleCard: React.FC<ArticleCardProps> = ({
  article,
  variant = "compact",
  className,
}) => {
  if (variant === "featured") {
    return (
      <Link
        to={`/article/${article.id}`}
        className={cn(
          "group block overflow-hidden rounded-lg border border-border/50 transition-all duration-300 hover:shadow-xl hover:border-accent",
          className
        )}
      >
        <div className="relative overflow-hidden">
          <img
            src={article.heroImage}
            alt={article.title}
            className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
        <div className="relative p-6 text-white">
          <div className="mb-3 inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold">
            {article.topic.name}
          </div>
          <h3 className="mb-2 line-clamp-2 text-xl font-bold transition-colors duration-200 group-hover:text-accent">
            {article.title}
          </h3>
          <p className="mb-4 line-clamp-2 text-sm text-gray-200">
            {article.excerpt}
          </p>
          <div className="flex items-center gap-4 border-t border-white/20 pt-4 text-xs">
            <div className="flex items-center gap-2">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="h-6 w-6 rounded-full object-cover"
              />
              <span>{article.author.name}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formatDate(article.publishedAt)}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/article/${article.id}`}
      className={cn(
        "group flex flex-col gap-4 overflow-hidden rounded-lg border border-border/50 p-4 transition-all duration-300 hover:border-accent hover:shadow-lg",
        className
      )}
    >
      <div className="relative overflow-hidden rounded-md">
        <img
          src={article.heroImage}
          alt={article.title}
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex-1 space-y-3">
        <div className="flex items-center gap-2">
          <span className="inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
            {article.topic.name}
          </span>
        </div>

        <h3 className="line-clamp-2 text-lg font-bold transition-colors duration-200 group-hover:text-accent">
          {article.title}
        </h3>

        <p className="line-clamp-2 text-sm text-muted-foreground">
          {article.excerpt}
        </p>
      </div>

      <div className="flex flex-wrap gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <User className="h-3.5 w-3.5" />
          <span>{article.author.name}</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          <span>{formatDate(article.publishedAt)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          <span>{article.readingTime} min</span>
        </div>
      </div>
    </Link>
  );
};
