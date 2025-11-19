import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ArrowLeft } from "lucide-react";

export default function Placeholder() {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;

  const pageTitles: Record<string, string> = {
    "/search": "Search",
    "/bookmarks": "Saved Articles",
    "/topic": "Topic",
    "/author": "Author",
  };

  const title = pageTitles[path] || "Page";

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="space-y-6">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="space-y-4">
            <h1 className="text-4xl font-bold">{title}</h1>
            <p className="text-lg text-muted-foreground">
              This page is coming soon. Ask me to fill in this page with content to get started!
            </p>
          </div>

          <div className="mt-12 rounded-lg border border-border/50 bg-muted/30 p-8">
            <p className="text-sm text-muted-foreground">
              To add content to this page, you can ask the assistant to implement:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground text-left inline-block">
              <li>• Search functionality with filters</li>
              <li>• Bookmarks management</li>
              <li>• Topic/section landing pages</li>
              <li>• Author profile pages</li>
              <li>• Settings and preferences</li>
              <li>• Comments system</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}
