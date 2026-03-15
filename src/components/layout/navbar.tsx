"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Plus, User, LogIn } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export function Navbar({ user }: { user: { username: string } | null }) {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 w-full glass border-b border-border/40 px-6 py-3 flex items-center justify-between"
    >
      <Link href="/" className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-lg shadow-primary/20">
          P
        </div>
        <span className="text-xl font-bold tracking-tight">Promptly</span>
      </Link>

      <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
        <Link href="/explore" className="hover:text-foreground transition-colors">Explore</Link>
        <Link href="/categories" className="hover:text-foreground transition-colors">Categories</Link>
        <Link href="/trending" className="hover:text-foreground transition-colors">Trending</Link>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <button aria-label="Search prompts" className="p-2 rounded-full hover:bg-accent transition-colors">
          <Search className="w-5 h-5" />
        </button>
        
        {user ? (
          <div className="flex items-center gap-3">
            <Link href="/prompts/new">
              <button className="hidden sm:flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
                <Plus className="w-4 h-4" />
                <span>New Prompt</span>
              </button>
            </Link>
            <Link href="/profile" className="w-9 h-9 rounded-full bg-accent flex items-center justify-center border border-border overflow-hidden">
               <User className="w-5 h-5" />
            </Link>
          </div>
        ) : (
          <Link href="/login">
            <button className="flex items-center gap-2 bg-foreground text-background px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity">
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
            </button>
          </Link>
        )}
      </div>
    </motion.nav>
  );
}
