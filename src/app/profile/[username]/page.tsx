import { notFound } from "next/navigation";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getDb } from "@/lib/db/client";
import { getUserByUsername, getUserStats, getPromptsWithSocial } from "@/lib/db/queries";
import { validateRequest } from "@/lib/auth/validate";
import { ProfileHeader } from "@/components/profile/profile-header";
import { PromptCard } from "@/components/prompts/prompt-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Grid2X2, Heart, Bookmark } from "lucide-react";

export const runtime = "edge";
export const preferredRegion = "auto";
export const dynamic = "force-dynamic";

interface ProfilePageProps {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ProfilePage({ params, searchParams }: ProfilePageProps) {
  const { username } = await params;
  const sParams = await searchParams;
  const { env } = await getCloudflareContext();
  const db = getDb(env);
  const { user: currentUser } = await validateRequest(env);

  const user = await getUserByUsername(db, username);
  if (!user) {
    notFound();
  }

  const stats = await getUserStats(db, user.id);
  const activeTab = (sParams.tab as string) || "prompts";

  // Fetch prompts based on active tab
  const { data: prompts } = await getPromptsWithSocial({
    db,
    userId: currentUser?.id,
    profileUserId: activeTab === "prompts" ? user.id : undefined,
    onlyLiked: activeTab === "liked",
    onlyBookmarked: activeTab === "saved",
    page: 1, // Basic version, pagination can be added later
  });

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8 pointer-events-auto">
      <ProfileHeader user={user} stats={stats} />

      <Tabs defaultValue={activeTab} className="w-full">
        <TabsList className="glass-card p-1 mb-8 w-full max-w-md mx-auto grid grid-cols-3">
          <TabsTrigger value="prompts" className="flex items-center gap-2">
            <Grid2X2 className="w-4 h-4" />
            <span className="hidden sm:inline">Prompts</span>
          </TabsTrigger>
          <TabsTrigger value="saved" className="flex items-center gap-2">
            <Bookmark className="w-4 h-4" />
            <span className="hidden sm:inline">Saved</span>
          </TabsTrigger>
          <TabsTrigger value="liked" className="flex items-center gap-2">
            <Heart className="w-4 h-4" />
            <span className="hidden sm:inline">Liked</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="prompts" className="mt-0">
          <PromptsGrid 
            prompts={prompts.map(p => ({ ...p, createdAt: p.createdAt.toISOString() }))} 
            emptyMessage="No prompts created yet." 
          />
        </TabsContent>
        <TabsContent value="saved" className="mt-0">
          <PromptsGrid 
            prompts={prompts.map(p => ({ ...p, createdAt: p.createdAt.toISOString() }))} 
            emptyMessage="No saved prompts yet." 
          />
        </TabsContent>
        <TabsContent value="liked" className="mt-0">
          <PromptsGrid 
            prompts={prompts.map(p => ({ ...p, createdAt: p.createdAt.toISOString() }))} 
            emptyMessage="No liked prompts yet." 
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function PromptsGrid({ prompts, emptyMessage }: { prompts: any[]; emptyMessage: string }) {
  if (prompts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 glass-card rounded-3xl border-dashed border-2">
        <p className="text-muted-foreground text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {prompts.map((prompt) => (
        <PromptCard key={prompt.id} {...prompt} />
      ))}
    </div>
  );
}
