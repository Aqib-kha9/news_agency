import React from "react";
import { Link } from "react-router-dom";
import { Article } from "@shared/api";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroProps {
  article: Article;
  className?: string;
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

export const Hero: React.FC<HeroProps> = ({ article, className }) => {
  return (
    <Link
      to={`/article/${article.id}`}
      className={cn("group block overflow-hidden rounded-xl border border-border/50", className)}
    >
      <div className="relative h-96 sm:h-[500px] w-full overflow-hidden bg-muted">
        {/* Background Image */}
        <img
          src={article.heroImage}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-60" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
          {/* Topic Badge */}
          <div className="mb-4 inline-block w-fit rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-background">
            {article.topic.name}
          </div>

          {/* Title */}
          <h1 className="mb-4 text-2xl sm:text-4xl font-bold text-white leading-tight line-clamp-3 group-hover:text-accent transition-colors duration-200">
            {article.title}
          </h1>

          {/* Description */}
          <p className="mb-6 text-sm sm:text-base text-gray-100 line-clamp-2">
            {article.excerpt}
          </p>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-4 border-t border-white/20 pt-4 text-xs sm:text-sm text-gray-200">
            <div className="flex items-center gap-2">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="h-7 w-7 rounded-full object-cover border border-white/30"
              />
              <span className="font-medium">{article.author.name}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {formatDate(article.publishedAt)}
            </div>

            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {article.readingTime} min read
            </div>

            {/* Arrow Icon */}
            <div className="ml-auto">
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
