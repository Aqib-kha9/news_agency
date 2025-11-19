import { Article, Author, Topic } from "../shared/api";

const authors: Author[] = [
  {
    id: "1",
    name: "Sarah Chen",
    bio: "Award-winning journalist covering technology and innovation.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    email: "sarah@example.com",
    social: { twitter: "@sarahchen", linkedin: "sarahchen" },
  },
  {
    id: "2",
    name: "Marcus Johnson",
    bio: "Political correspondent with 15 years of experience in investigative journalism.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    email: "marcus@example.com",
    social: { twitter: "@mjohnson", linkedin: "marcusjohnson" },
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    bio: "Climate and sustainability reporter focused on real solutions.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    email: "elena@example.com",
    social: { twitter: "@elenarod", linkedin: "elenarod" },
  },
  {
    id: "4",
    name: "David Park",
    bio: "Business reporter covering markets, startups, and economics.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    email: "david@example.com",
    social: { twitter: "@dpark", linkedin: "davidpark" },
  },
];

const topics: Topic[] = [
  { id: "1", name: "Technology", slug: "technology", description: "Latest in tech innovation", color: "#3B82F6" },
  { id: "2", name: "Politics", slug: "politics", description: "Political news and analysis", color: "#EF4444" },
  { id: "3", name: "Climate", slug: "climate", description: "Climate and environment", color: "#10B981" },
  { id: "4", name: "Business", slug: "business", description: "Business and markets", color: "#F59E0B" },
  { id: "5", name: "Culture", slug: "culture", description: "Arts, culture, and entertainment", color: "#8B5CF6" },
  { id: "6", name: "Health", slug: "health", description: "Health and wellness", color: "#EC4899" },
];

export const articles: Article[] = [
  {
    id: "1",
    title: "The Future of AI: How Machine Learning is Reshaping Industries",
    slug: "future-of-ai",
    excerpt: "Artificial intelligence is no longer science fiction. Explore how AI is transforming business, healthcare, and everyday life.",
    content: `<h2>Introduction</h2>
<p>Artificial intelligence has moved from the realm of science fiction into the real world of business and daily life. Companies across every sector are leveraging machine learning to improve efficiency, reduce costs, and create entirely new business models.</p>

<h2>Key Applications</h2>
<p>From healthcare diagnostics to autonomous vehicles, AI is enabling capabilities that were unimaginable just a decade ago. Medical professionals now use AI-powered tools to detect cancers earlier than human radiologists.</p>

<blockquote>"The question is no longer if AI will change the world, but how quickly and how we choose to guide that change." - Sarah Chen</blockquote>

<p>In manufacturing, machine learning algorithms optimize production lines in real-time, reducing waste by up to 20%. Transportation companies are reimagining logistics with AI-powered route optimization.</p>

<h2>Challenges Ahead</h2>
<p>Despite tremendous progress, significant challenges remain. Bias in training data, interpretability of AI decisions, and workforce displacement are concerns that require thoughtful solutions.</p>

<p>The path forward requires collaboration between technologists, policymakers, and society at large to ensure AI benefits are widely shared.</p>`,
    heroImage: "https://plus.unsplash.com/premium_photo-1661443598082-afd740d6d07c?q=80&w=1889&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    author: authors[0],
    topic: topics[0],
    tags: ["AI", "Machine Learning", "Technology", "Innovation"],
    publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    readingTime: 8,
    featured: true,
    views: 15420,
  },
  {
    id: "2",
    title: "Climate Report: Global Emissions Hit Record High in 2024",
    slug: "climate-report-2024",
    excerpt: "New UN data shows carbon emissions reached unprecedented levels, but renewable energy adoption offers hope for the future.",
    content: `<h2>The Numbers</h2>
<p>Global carbon dioxide emissions reached an all-time high in 2024, according to the latest UN Climate Report. The increase is primarily driven by growing energy demands in developing nations.</p>

<blockquote>"We have the technology and the knowledge to turn this around, but we need political will and investment." - Elena Rodriguez</blockquote>

<p>However, the report also highlights positive trends. Solar and wind energy capacity continues to grow exponentially, now representing 35% of global electricity generation.</p>

<h2>Regional Insights</h2>
<p>Europe continues to lead in emissions reduction, with renewable energy accounting for over 50% of electricity generation. Meanwhile, Asia faces the greatest challenges due to rapid industrialization.</p>

<h2>Path to Net Zero</h2>
<p>Scientists emphasize that reaching net-zero emissions by 2050 is still possible, but requires unprecedented commitment to renewable energy infrastructure and policy changes.</p>`,
    heroImage: "https://images.unsplash.com/photo-1509452773172-d4ec65a17282?w=1200&h=600&fit=crop",
    author: authors[2],
    topic: topics[2],
    tags: ["Climate", "Environment", "Science", "Sustainability"],
    publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    readingTime: 6,
    featured: true,
    views: 9850,
  },
  {
    id: "3",
    title: "Election Night: Voters Choose New Direction",
    slug: "election-night",
    excerpt: "Historic voter turnout marks a pivotal moment in the nation's political landscape with unexpected shifts across regions.",
    content: `<h2>Breaking Results</h2>
<p>Election night brought surprising results as voters across the nation delivered a clear mandate for change. With historically high turnout, voters demonstrated strong engagement with the political process.</p>

<blockquote>"This is a moment of reckoning for all parties to listen to what voters are saying." - Marcus Johnson</blockquote>

<p>Key races saw unexpected outcomes, particularly in traditionally competitive districts where new candidates emerged victorious against established politicians.</p>

<h2>Analysis</h2>
<p>Political analysts point to several factors contributing to the results: economic concerns, healthcare policy debates, and a desire for new leadership.</p>

<h2>What's Next</h2>
<p>The newly elected officials face significant challenges including legislative priorities, coalition-building, and addressing the concerns of constituents who didn't vote for them.</p>`,
    heroImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop",
    author: authors[1],
    topic: topics[1],
    tags: ["Politics", "Election", "Government"],
    publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    readingTime: 7,
    featured: true,
    views: 12300,
  },
  {
    id: "4",
    title: "Tech Stock Surge: Market Reacts to Earnings Reports",
    slug: "tech-stock-surge",
    excerpt: "Major technology companies report stronger-than-expected earnings, driving market gains and renewed investor confidence.",
    content: `<h2>Market Overview</h2>
<p>Technology stocks surged following a wave of positive earnings reports from major companies. The gains reflect investor optimism about the sector's continued growth prospects.</p>

<p>Cloud computing services, artificial intelligence products, and cybersecurity solutions drove earnings growth across the industry.</p>

<blockquote>"The fundamentals of the tech sector remain strong despite macro uncertainties." - David Park</blockquote>

<h2>Company Performance</h2>
<p>Leading technology firms reported revenue growth ranging from 12% to 28% year-over-year, with particularly strong performance in enterprise software and cloud services.</p>

<h2>Looking Ahead</h2>
<p>Analysts remain cautiously optimistic, noting that while valuations are higher, earnings growth justifies current price levels for quality companies.</p>`,
    heroImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=600&fit=crop",
    author: authors[3],
    topic: topics[3],
    tags: ["Business", "Markets", "Technology", "Finance"],
    publishedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    readingTime: 5,
    featured: false,
    views: 7650,
  },
  {
    id: "5",
    title: "New Documentary Challenges Conventional Wisdom",
    slug: "new-documentary",
    excerpt: "A groundbreaking film explores untold stories and challenges established narratives in stunning visual format.",
    content: `<h2>The Film</h2>
<p>A new documentary has captured audiences worldwide with its innovative storytelling and stunning cinematography. The film challenges viewers to reconsider established beliefs about a pivotal historical period.</p>

<p>Directors spent three years gathering footage from multiple continents, interviewing over 200 people to construct a comprehensive narrative.</p>

<h2>Critical Reception</h2>
<p>Film critics have praised the documentary for its balanced approach and compelling visual presentation. It premiered at three major film festivals, winning the Audience Award at each venue.</p>

<h2>Impact</h2>
<p>Since its release, the documentary has sparked important conversations among historians, academics, and the general public about understanding history from multiple perspectives.</p>`,
    heroImage: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=1200&h=600&fit=crop",
    author: authors[0],
    topic: topics[4],
    tags: ["Culture", "Documentary", "Arts", "Film"],
    publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    readingTime: 6,
    featured: false,
    views: 5420,
  },
  {
    id: "6",
    title: "Breakthrough in Cancer Research Offers New Hope",
    slug: "cancer-breakthrough",
    excerpt: "Scientists announce a major discovery that could revolutionize treatment approaches for certain types of cancer.",
    content: `<h2>The Discovery</h2>
<p>Researchers at leading medical institutions have identified a new mechanism in cancer cell behavior that could lead to more effective treatments. The breakthrough comes after a decade of focused research.</p>

<p>The discovery targets a previously unknown vulnerability in cancer cells, offering potential for treatments with fewer side effects.</p>

<h2>Next Steps</h2>
<p>Clinical trials are expected to begin within six months. If successful, the treatment could become available to patients within five years.</p>

<blockquote>"This represents a fundamental shift in how we approach cancer treatment." - Leading researcher</blockquote>

<h2>Implications</h2>
<p>The research team estimates this approach could eventually help millions of patients worldwide, particularly those with advanced-stage disease.</p>`,
    heroImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=600&fit=crop",
    author: authors[2],
    topic: topics[5],
    tags: ["Health", "Medicine", "Science", "Research"],
    publishedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    readingTime: 7,
    featured: false,
    views: 8920,
  },
];

// Generate additional articles to fill out the feed
for (let i = 7; i <= 25; i++) {
  const randomAuthor = authors[Math.floor(Math.random() * authors.length)];
  const randomTopic = topics[Math.floor(Math.random() * topics.length)];
  const daysAgo = Math.floor(Math.random() * 30);
  const hours = Math.floor(Math.random() * 24);

  articles.push({
    id: i.toString(),
    title: `Article Title ${i}: Breaking News and Insights`,
    slug: `article-${i}`,
    excerpt: `This is a compelling excerpt for article ${i} that summarizes the main content in an engaging way.`,
    content: `<p>Article ${i} content goes here with detailed information and insights.</p>`,
    heroImage: `https://images.unsplash.com/photo-${1500000000000 + i * 1000}?w=1200&h=600&fit=crop`,
    author: randomAuthor,
    topic: randomTopic,
    tags: [randomTopic.name, "News"],
    publishedAt: new Date(Date.now() - (daysAgo * 24 + hours) * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - (daysAgo * 24 + hours) * 60 * 60 * 1000).toISOString(),
    readingTime: Math.floor(Math.random() * 10) + 3,
    featured: i < 4,
    views: Math.floor(Math.random() * 20000) + 1000,
  });
}

export function getArticles(limit: number = 12, page: number = 1, topic?: string): Article[] {
  let filtered = articles;

  if (topic) {
    filtered = articles.filter((a) => a.topic.slug === topic);
  }

  const start = (page - 1) * limit;
  return filtered.slice(start, start + limit);
}

export function getArticleById(id: string): Article | undefined {
  return articles.find((a) => a.id === id);
}

export function getAuthorById(id: string): Author | undefined {
  return authors.find((a) => a.id === id);
}

export function getAuthorArticles(authorId: string): Article[] {
  return articles.filter((a) => a.author.id === authorId);
}

export function getTopics(): Topic[] {
  return topics;
}

export function searchArticles(query: string): Article[] {
  const q = query.toLowerCase();
  return articles.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export function getRelatedArticles(articleId: string, limit: number = 3): Article[] {
  const article = getArticleById(articleId);
  if (!article) return [];

  return articles
    .filter((a) => a.id !== articleId && a.topic.id === article.topic.id)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
}
