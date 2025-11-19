// Minimal JS version of server/data.ts for Vercel serverless functions
const authors = [
  {
    id: "1",
    name: "Sarah Chen",
    bio: "Award-winning journalist covering technology and innovation.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    email: "sarah@example.com",
    social: { twitter: "@sarahchen", linkedin: "sarahchen" },
  },
  {
    id: "2",
    name: "Marcus Johnson",
    bio: "Political correspondent with 15 years of experience in investigative journalism.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    email: "marcus@example.com",
    social: { twitter: "@mjohnson", linkedin: "marcusjohnson" },
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    bio: "Climate and sustainability reporter focused on real solutions.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    email: "elena@example.com",
    social: { twitter: "@elenarod", linkedin: "elenarod" },
  },
  {
    id: "4",
    name: "David Park",
    bio: "Business reporter covering markets, startups, and economics.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    email: "david@example.com",
    social: { twitter: "@dpark", linkedin: "davidpark" },
  },
];

const topics = [
  { id: "1", name: "Technology", slug: "technology", description: "Latest in tech innovation", color: "#3B82F6" },
  { id: "2", name: "Politics", slug: "politics", description: "Political news and analysis", color: "#EF4444" },
  { id: "3", name: "Climate", slug: "climate", description: "Climate and environment", color: "#10B981" },
  { id: "4", name: "Business", slug: "business", description: "Business and markets", color: "#F59E0B" },
  { id: "5", name: "Culture", slug: "culture", description: "Arts, culture, and entertainment", color: "#8B5CF6" },
  { id: "6", name: "Health", slug: "health", description: "Health and wellness", color: "#EC4899" },
];

const articles = [];

function addArticle(a) {
  articles.push(a);
}

addArticle({
  id: "1",
  title: "The Future of AI: How Machine Learning is Reshaping Industries",
  slug: "future-of-ai",
  excerpt: "Artificial intelligence is no longer science fiction. Explore how AI is transforming business, healthcare, and everyday life.",
  content: "<p>AI content</p>",
  heroImage: "https://plus.unsplash.com/premium_photo-1661443598082-afd740d6d07c?q=80&w=1889&auto=format&fit=crop&ixlib=rb-4.1.0",
  author: authors[0],
  topic: topics[0],
  tags: ["AI", "Machine Learning", "Technology", "Innovation"],
  publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  readingTime: 8,
  featured: true,
  views: 15420,
});

addArticle({
  id: "2",
  title: "Climate Report: Global Emissions Hit Record High in 2024",
  slug: "climate-report-2024",
  excerpt: "New UN data shows carbon emissions reached unprecedented levels, but renewable energy adoption offers hope for the future.",
  content: "<p>Climate content</p>",
  heroImage: "https://images.unsplash.com/photo-1509452773172-d4ec65a17282?w=1200&h=600&fit=crop",
  author: authors[2],
  topic: topics[2],
  tags: ["Climate", "Environment", "Science", "Sustainability"],
  publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  readingTime: 6,
  featured: true,
  views: 9850,
});

// generate additional simple articles
for (let i = 3; i <= 20; i++) {
  const author = authors[i % authors.length];
  const topic = topics[i % topics.length];
  addArticle({
    id: String(i),
    title: `Article Title ${i}`,
    slug: `article-${i}`,
    excerpt: `Excerpt for article ${i}`,
    content: `<p>Content for article ${i}</p>`,
    heroImage: `https://images.unsplash.com/photo-${1500000000000 + i * 1000}?w=1200&h=600&fit=crop`,
    author,
    topic,
    tags: [topic.name, "News"],
    publishedAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString(),
    readingTime: 4 + (i % 6),
    featured: i < 4,
    views: 1000 + i * 100,
  });
}

function getArticles(limit = 12, page = 1, topicSlug) {
  let filtered = articles;
  if (topicSlug) filtered = articles.filter((a) => a.topic.slug === topicSlug);
  const start = (page - 1) * limit;
  return filtered.slice(start, start + limit);
}

function getArticleById(id) {
  return articles.find((a) => a.id === String(id));
}

function getTopics() {
  return topics;
}

function searchArticles(query) {
  const q = (query || "").toLowerCase();
  return articles.filter(
    (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.tags.some((t) => t.toLowerCase().includes(q))
  );
}

function getRelatedArticles(articleId, limit = 3) {
  const article = getArticleById(articleId);
  if (!article) return [];
  return articles
    .filter((a) => a.id !== String(articleId) && a.topic.id === article.topic.id)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
}

module.exports = {
  getArticles,
  getArticleById,
  getTopics,
  searchArticles,
  getRelatedArticles,
};
