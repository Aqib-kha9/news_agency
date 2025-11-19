/**
 * Shared types between client and server
 */

export interface Author {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  email?: string;
  social?: {
    twitter?: string;
    linkedin?: string;
  };
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  heroImage: string;
  heroVideo?: string;
  author: Author;
  topic: Topic;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  relatedArticles?: string[]; // IDs of related articles
  featured: boolean;
  views: number;
}

export interface Topic {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
}

export interface Bookmark {
  articleId: string;
  savedAt: string;
}

export interface Comment {
  id: string;
  articleId: string;
  author: string;
  email: string;
  content: string;
  createdAt: string;
}

export interface SearchResult {
  id: string;
  title: string;
  excerpt: string;
  topic: string;
  publishedAt: string;
}

// API Response types
export interface ArticlesResponse {
  articles: Article[];
  total: number;
  page: number;
  limit: number;
}

export interface ArticleResponse {
  article: Article;
}

export interface AuthorsResponse {
  authors: Author[];
}

export interface AuthorResponse {
  author: Author;
  articles: Article[];
}

export interface TopicsResponse {
  topics: Topic[];
}

export interface SearchResponse {
  results: SearchResult[];
  total: number;
  query: string;
}

export interface BookmarksResponse {
  bookmarks: Article[];
}

export interface CommentsResponse {
  comments: Comment[];
}
