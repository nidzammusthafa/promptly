"use client";

import { motion } from "framer-motion";
import { User, Calendar, Star, Heart, Bookmark } from "lucide-react";

interface ProfileHeaderProps {
  user: {
    username: string;
    createdAt: Date;
    bio?: string | null;
    avatarUrl?: string | null;
  };
  stats: {
    totalPrompts: number;
    totalLikes: number;
    totalBookmarks: number;
  };
}

export function ProfileHeader({ user, stats }: ProfileHeaderProps) {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(user.createdAt);

  return (
    <div className="relative mb-16">
      {/* Background Glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8 pb-8 border-b border-border/40">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-32 h-32 rounded-3xl glass-card flex items-center justify-center border-2 border-primary/20 bg-linear-to-br from-primary/10 to-transparent overflow-hidden shrink-0"
        >
          {user.avatarUrl ? (
            <img 
              src={user.avatarUrl} 
              alt={user.username} 
              className="w-full h-full object-cover"
            />
          ) : (
            <User className="w-16 h-16 text-primary" />
          )}
        </motion.div>

        <div className="flex-1 text-center md:text-left pt-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
              AI Engineer
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-heading mb-4">
              {user.username}
            </h1>
            
            {user.bio && (
              <p className="text-muted-foreground text-lg mb-4 max-w-xl">
                {user.bio}
              </p>
            )}

            <div className="flex items-center justify-center md:justify-start gap-4 text-muted-foreground text-sm">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                Joined {formattedDate}
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-4 w-full md:w-auto"
        >
          <StatCard 
            icon={<Star className="w-4 h-4 text-amber-500" />} 
            label="Prompts" 
            value={stats.totalPrompts} 
          />
          <StatCard 
            icon={<Heart className="w-4 h-4 text-destructive" />} 
            label="Likes" 
            value={stats.totalLikes} 
          />
          <StatCard 
            icon={<Bookmark className="w-4 h-4 text-primary" />} 
            label="Saved" 
            value={stats.totalBookmarks} 
          />
        </motion.div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="glass-card p-4 rounded-2xl border border-white/5 flex flex-col items-center text-center group hover:border-primary/20 transition-all duration-300">
      <div className="p-2 rounded-xl bg-accent mb-2 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <span className="text-xl font-bold outfit">{value}</span>
      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mt-1">
        {label}
      </span>
    </div>
  );
}
