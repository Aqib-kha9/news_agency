import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Moon, Sun, Search, Settings, Bookmark } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

interface TopNavProps {
  onSettingsClick?: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({ onSettingsClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const cycleTheme = () => {
    const themes = ["light", "dark", "sepia"] as const;
    const currentIndex = themes.indexOf(theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(nextTheme);
  };

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Bookmarks", href: "/bookmarks" },
    { label: "Search", href: "/search" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-lg transition-colors hover:text-accent">
            <div className="h-8 w-8 rounded-md bg-accent flex items-center justify-center text-background font-bold">
              N
            </div>
            <span className="hidden sm:inline">News</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-sm font-medium transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {}}
              className="p-2 transition-colors hover:text-accent hidden sm:inline-flex"
              title="Search"
            >
              <Search className="h-5 w-5" />
            </button>

            <button
              onClick={cycleTheme}
              className="p-2 transition-colors hover:text-accent"
              title={`Switch to ${theme === "light" ? "dark" : theme === "dark" ? "sepia" : "light"} mode`}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : theme === "sepia" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            <button
              onClick={onSettingsClick}
              className="p-2 transition-colors hover:text-accent hidden sm:inline-flex"
              title="Settings"
            >
              <Settings className="h-5 w-5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 transition-colors hover:text-accent md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="border-t border-border/50 py-4 md:hidden space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="block px-2 py-2 text-sm font-medium transition-colors hover:text-accent"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={onSettingsClick}
              className="w-full text-left px-2 py-2 text-sm font-medium transition-colors hover:text-accent flex items-center gap-2"
            >
              <Settings className="h-4 w-4" />
              Settings
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};
