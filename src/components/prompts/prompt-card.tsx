"use client";

import { motion } from "framer-motion";
import { Copy, Heart, Bookmark, MoreHorizontal } from "lucide-react";
import { toggleLike, toggleBookmark } from "@/lib/actions/social";
import { toast } from "sonner";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface PromptCardProps {
  prompt: {
    id: string;
    title: string;
    content: string;
    description: string | null;
    category: string;
    username: string;
    authorAvatar: string | null;
    likesCount: number;
    bookmarksCount: number;
    isLiked: boolean;
    isBookmarked: boolean;
    createdAt: string;
  };
}

export function PromptCard({ prompt }: PromptCardProps) {
  const [likes, setLikes] = useState(prompt.likesCount);
  const [isLiked, setIsLiked] = useState(prompt.isLiked);
  const [isBookmarked, setIsBookmarked] = useState(prompt.isBookmarked);
  const [isLiking, setIsLiking] = useState(false);
  const [isBookmarking, setIsBookmarking] = useState(false);

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (isLiking) return;

    // Optimistic UI
    const newLiked = !isLiked;
    setIsLiked(newLiked);
    setLikes(prev => newLiked ? prev + 1 : prev - 1);
    setIsLiking(true);

    try {
      const result = await toggleLike(prompt.id);
      if (!result.success) {
        // Rollback
        setIsLiked(!newLiked);
        setLikes(prev => !newLiked ? prev + 1 : prev - 1);
      }
    } catch {
      toast.error("Failed to like prompt. Are you signed in?");
      // Rollback
      setIsLiked(!newLiked);
      setLikes(prev => !newLiked ? prev + 1 : prev - 1);
    } finally {
      setIsLiking(false);
    }
  };

  const handleBookmark = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (isBookmarking) return;

    setIsBookmarked(!isBookmarked);
    setIsBookmarking(true);

    try {
      const result = await toggleBookmark(prompt.id);
      if (!result.success) {
        setIsBookmarked(!isBookmarked);
      } else {
        toast.success(result.bookmarked ? "Saved to bookmarks" : "Removed from bookmarks");
      }
    } catch {
      toast.error("Failed to save. Are you signed in?");
      setIsBookmarked(!isBookmarked);
    } finally {
      setIsBookmarking(false);
    }
  };

  const copyToClipboard = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(prompt.content);
    toast.success("Prompt copied to clipboard!");
  };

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
          <div className="flex items-center gap-1">
            <button
              onClick={handleBookmark}
              disabled={isBookmarking}
              aria-label={isBookmarked ? "Remove from bookmarks" : "Add to bookmarks"}
              className={cn(
                "p-2 rounded-full transition-all active:scale-90",
                isBookmarked ? "text-primary bg-primary/10" : "text-muted-foreground hover:bg-accent"
              )}
            >
              <Bookmark className={cn("w-4 h-4", isBookmarked && "fill-current")} />
            </button>
            <button
              aria-label="More options"
              className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-accent"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        <h3 className="text-lg font-bold mb-2 line-clamp-1 group-hover:text-primary transition-colors font-heading">
          {prompt.title}
        </h3>

        <p className="text-muted-foreground line-clamp-3 mb-6 bg-accent/30 p-4 rounded-2xl border border-white/5 font-mono text-xs leading-relaxed italic">
          &quot;{prompt.content}&quot;
        </p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full glass-card border border-primary/20 flex items-center justify-center overflow-hidden shrink-0">
              {prompt.authorAvatar ? (
                <img 
                  src={prompt.authorAvatar} 
                  alt={prompt.username} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-[10px] font-bold text-primary">
                  {prompt.username.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <span className="text-xs font-semibold text-foreground/80">
              {prompt.username}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={handleLike}
              disabled={isLiking}
              className={cn(
                "flex items-center gap-1.5 text-xs transition-colors p-2 rounded-full hover:bg-destructive/10",
                isLiked ? "text-destructive" : "text-muted-foreground hover:text-destructive"
              )}
            >
              <Heart className={cn("w-4 h-4", isLiked && "fill-current")} />
              <span className="font-medium">{likes}</span>
            </button>
            <button
              onClick={copyToClipboard}
              aria-label="Copy prompt"
              className="p-2 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all active:scale-90"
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
