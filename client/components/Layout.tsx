import React, { useState } from "react";
import { TopNav } from "./TopNav";
import { SettingsModal } from "./SettingsModal";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopNav onSettingsClick={() => setSettingsOpen(true)} />
      <main className="flex-1">
        {children}
      </main>
      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
};
