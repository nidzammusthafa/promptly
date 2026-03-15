import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getDb } from "@/lib/db/client";
import { categories } from "@/lib/db/schema";
import { getPromptsWithSocial } from "@/lib/db/queries";
import { PromptCard } from "@/components/prompts/prompt-card";
import { PromptFilter } from "@/components/prompts/prompt-filter";
import { Pagination } from "@/components/prompts/pagination";
import { validateRequest } from "@/lib/auth/validate";

export const dynamic = "force-dynamic";

interface ExplorePageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    page?: string;
  }>;
}

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const { q, category: categorySlug, page } = await searchParams;
  const currentPage = parseInt(page || "1");
  const { env } = await getCloudflareContext();
  const db = getDb(env);
  const { user } = await validateRequest(env);

  // Get active categories for filter
  const activeCategories = await db.select().from(categories);

  const { data: allPrompts, totalPages } = await getPromptsWithSocial({
    db,
    userId: user?.id,
    q,
    categorySlug,
    page: currentPage,
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
      <header className="mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight outfit mb-6 bg-linear-to-r from-foreground to-foreground/50 bg-clip-text text-transparent">
          Explore Prompts
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
          Discover industry-leading prompts crafted by a global community of AI engineers,
          optimized for GPT-4, Midjourney, and more.
        </p>
      </header>

      <PromptFilter categories={activeCategories} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {allPrompts.length > 0 ? (
          allPrompts.map((prompt) => (
            <PromptCard 
              key={prompt.id} 
              prompt={{
                ...prompt,
                createdAt: (prompt.createdAt as Date).toISOString()
              }} 
            />
          ))
        ) : (
          <div className="col-span-full py-32 rounded-3xl glass border-dashed border-white/10 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-accent/50 flex items-center justify-center mb-6">
              <SearchIcon className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No prompts found</h3>
            <p className="text-muted-foreground max-w-sm">
              We couldn&apos;t find any prompts matching your criteria. 
              Try adjusting your search or category filters.
            </p>
          </div>
        )}
      </div>

      <Pagination totalPages={totalPages} currentPage={currentPage} />
    </div>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
