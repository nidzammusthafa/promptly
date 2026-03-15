import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getDb } from "@/lib/db/client";
import { categories as categoriesTable } from "@/lib/db/schema";
import { createPrompt } from "@/lib/actions/prompt";

export const dynamic = "force-dynamic";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default async function NewPromptPage() {
  const { env } = await getCloudflareContext();
  const db = getDb(env);

  const categories = await db.select().from(categoriesTable);

  return (
    <div className="container max-w-2xl py-10 mx-auto">
      <Card className="border-none shadow-2xl bg-white/50 backdrop-blur-xl dark:bg-zinc-900/50">
        <CardHeader>
          <CardTitle className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Share Your Secret Sauce 🚀
          </CardTitle>
          <CardDescription className="text-zinc-500 dark:text-zinc-400">
            Create a high-quality prompt that others can learn from and use.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={createPrompt} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-medium">
                Title
              </Label>
              <Input
                id="title"
                name="title"
                placeholder="e.g. Masterful Content Writer for Blogs"
                className="bg-white/50 dark:bg-zinc-800/50"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="categoryId" className="text-sm font-medium">
                Category
              </Label>
              <Select name="categoryId" required>
                <SelectTrigger className="bg-white/50 dark:bg-zinc-800/50">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.length > 0 ? (
                    categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="none" disabled>
                      No categories found
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm font-medium">
                Description (Optional)
              </Label>
              <Input
                id="description"
                name="description"
                placeholder="Briefly explain what this prompt does"
                className="bg-white/50 dark:bg-zinc-800/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content" className="text-sm font-medium">
                Prompt Content
              </Label>
              <Textarea
                id="content"
                name="content"
                placeholder="Paste your full prompt here..."
                className="min-h-[200px] bg-white/50 dark:bg-zinc-800/50"
                required
              />
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button variant="ghost" type="button">
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/20"
              >
                Publish Prompt
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
