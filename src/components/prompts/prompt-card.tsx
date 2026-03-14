"use client";

import { motion } from "framer-motion";
import { Copy, Heart, MoreHorizontal } from "lucide-react";

interface PromptCardProps {
  prompt: {
    id: string;
    title: string;
    content: string;
    category: string;
    username: string;
    likes: number;
    createdAt: string;
  };
}

export function PromptCard({ prompt }: PromptCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col bg-card border border-border/40 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
            {prompt.category}
          </span>
          <button
            aria-label="More options"
            className="text-muted-foreground hover:text-foreground transition-colors p-1"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>

        <h3 className="text-lg font-bold mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {prompt.title}
        </h3>

        <p className="text-muted-foreground line-clamp-3 mb-6 bg-accent/30 p-4 rounded-2xl border border-white/5 font-mono text-xs leading-relaxed italic">
          &quot;{prompt.content}&quot;
        </p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-[10px] font-bold">
              {prompt.username.charAt(0)}
            </div>
            <span className="text-xs font-semibold text-foreground/80">
              {prompt.username}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-colors">
              <Heart className="w-4 h-4" />
              <span>{prompt.likes}</span>
            </button>
            <button
              aria-label="Copy prompt"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Hover Overlay Action */}
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
}
