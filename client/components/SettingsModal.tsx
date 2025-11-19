import React from "react";
import { useTheme } from "@/context/ThemeContext";
import { X } from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { theme, setTheme, fontSize, setFontSize } = useTheme();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-lg">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">Settings</h2>
          <button
            onClick={onClose}
            className="p-1 transition-colors hover:text-accent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Theme Selection */}
        <div className="mb-8 space-y-3">
          <label className="block text-sm font-semibold">Theme</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: "light" as const, label: "Light" },
              { value: "dark" as const, label: "Dark" },
              { value: "sepia" as const, label: "Sepia" },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setTheme(option.value)}
                className={`rounded-md border-2 px-3 py-2 text-sm font-medium transition-all ${
                  theme === option.value
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border text-foreground hover:border-accent/50"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Font Size */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold">
            Text Size: {fontSize}px
          </label>
          <input
            type="range"
            min="14"
            max="24"
            value={fontSize}
            onChange={(e) => setFontSize(parseInt(e.target.value, 10))}
            className="w-full cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Smaller</span>
            <span>Larger</span>
          </div>

          {/* Preview */}
          <div className="mt-4 rounded-md border border-border/50 bg-muted/30 p-4">
            <p className="text-xs text-muted-foreground">Preview:</p>
            <p className="mt-2">This is how your text will look.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-end gap-3 border-t border-border/50 pt-6">
          <button
            onClick={onClose}
            className="rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
