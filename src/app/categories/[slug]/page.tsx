import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getDb } from "@/lib/db/client";
import { categories } from "@/lib/db/schema";
import { getPromptsWithSocial } from "@/lib/db/queries";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { PromptCard } from "@/components/prompts/prompt-card";
import { validateRequest } from "@/lib/auth/validate";

export const dynamic = "force-dynamic";

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const { env } = await getCloudflareContext();
  const db = getDb(env);
  const { user } = await validateRequest(env);

  // Get category details
  const [category] = await db
    .select()
    .from(categories)
    .where(eq(categories.slug, slug))
    .limit(1);

  if (!category) {
    notFound();
  }

  // Get prompts for this category using the shared utility
  const { data: categoryPrompts } = await getPromptsWithSocial({
    db,
    userId: user?.id,
    categorySlug: slug,
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
      <header className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
          Category
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight outfit mb-6">
          {category.name}
        </h1>
        {category.description && (
          <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
            {category.description}
          </p>
        )}
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {categoryPrompts.length > 0 ? (
          categoryPrompts.map((prompt) => (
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
            <h3 className="text-2xl font-bold mb-2">No prompts here yet</h3>
            <p className="text-muted-foreground max-w-sm">
              Be the first to share a prompt in the {category.name} category!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
