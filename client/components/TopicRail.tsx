import React from "react";
import { Link } from "react-router-dom";
import { Topic } from "@shared/api";

interface TopicRailProps {
  topics: Topic[];
}

export const TopicRail: React.FC<TopicRailProps> = ({ topics }) => {
  return (
    <div className="relative py-6">
      <h2 className="mb-4 text-lg font-bold">Topics</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        <Link
          to="/"
          className="flex-shrink-0 rounded-full border border-border px-4 py-2 text-sm font-medium transition-all hover:border-accent hover:bg-accent/10 whitespace-nowrap"
        >
          All
        </Link>
        {topics.map((topic) => (
          <Link
            key={topic.id}
            to={`/?topic=${topic.slug}`}
            className="flex-shrink-0 rounded-full border border-border px-4 py-2 text-sm font-medium transition-all hover:border-accent hover:bg-accent/10 whitespace-nowrap"
            style={{
              borderColor: topic.color,
            }}
          >
            {topic.name}
          </Link>
        ))}
      </div>
    </div>
  );
};
