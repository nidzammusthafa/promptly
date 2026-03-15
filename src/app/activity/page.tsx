import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getDb } from "@/lib/db/client";
import { getGlobalActivity } from "@/lib/db/queries";
import { formatDistanceToNow } from "date-fns";
import { Heart, Bookmark, User, Zap } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export const runtime = "edge";
export const preferredRegion = "auto";
export const dynamic = "force-dynamic";

export default async function ActivityPage() {
  const { env } = await getCloudflareContext();
  const db = getDb(env);
  const activity = await getGlobalActivity(db);

  return (
    <div className="container max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20">
          <Zap className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h1 className="text-4xl font-bold outfit tracking-tight">Activity Feed</h1>
          <p className="text-muted-foreground mt-1">Real-time interactions from the community</p>
        </div>
      </div>

      <div className="space-y-4">
        {activity.length === 0 ? (
          <div className="text-center py-20 glass-card rounded-3xl border-dashed border-2">
            <p className="text-muted-foreground">No activity yet. Be the first to interact!</p>
          </div>
        ) : (
          activity.map((item, index) => (
            <ActivityItem key={`${item.type}-${item.promptId}-${index}`} item={item} index={index} />
          ))
        )}
      </div>
    </div>
  );
}

function ActivityItem({ item, index }: { item: any; index: number }) {
  const isLike = item.type === "like";

  return (
    <div 
      className="glass-card p-6 rounded-2xl border border-white/5 flex items-start gap-4 hover:border-primary/20 transition-all duration-300 group"
    >
      <div className={`p-3 rounded-xl ${isLike ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"} group-hover:scale-105 transition-transform`}>
        {isLike ? <Heart className="w-5 h-5 fill-current" /> : <Bookmark className="w-5 h-5 fill-current" />}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm md:text-base leading-relaxed">
          <Link href={`/profile/${item.username}`} className="font-bold text-foreground hover:text-primary transition-colors">
            {item.username}
          </Link>
          <span className="text-muted-foreground mx-1.5">
            {isLike ? "liked" : "bookmarked"}
          </span>
          <Link href={`/prompt/${item.promptId}`} className="font-bold text-foreground hover:text-primary transition-colors italic">
            &quot;{item.promptTitle}&quot;
          </Link>
        </p>
        <span className="text-xs text-muted-foreground mt-2 block">
          {formatDistanceToNow(item.createdAt, { addSuffix: true })}
        </span>
      </div>

      <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-accent border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
        <User className="w-4 h-4 text-muted-foreground" />
      </div>
    </div>
  );
}
