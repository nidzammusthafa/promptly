import { redirect } from "next/navigation";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { validateRequest } from "@/lib/auth/validate";
import { getDb } from "@/lib/db/client";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { SettingsForm } from "@/app/settings/settings-form";

export const runtime = "edge";
export const preferredRegion = "auto";
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const { env } = getCloudflareContext();
  const { user } = await validateRequest(env);

  if (!user) {
    redirect("/login");
  }

  const db = getDb(env);
  const userProfile = await db.query.users.findFirst({
    where: eq(users.id, user.id),
  });

  if (!userProfile) {
    redirect("/login");
  }

  return (
    <div className="container max-w-2xl py-12 px-4">
      <div className="space-y-8">
        <div>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground">
            Settings
          </h1>
          <p className="mt-2 text-muted-foreground">
            Manage your profile details and preferences.
          </p>
        </div>

        <div className="glass shadow-2xl rounded-3xl p-8 border border-primary/10">
          <SettingsForm
            initialData={{
              username: userProfile.username,
              bio: userProfile.bio || "",
              avatarUrl: userProfile.avatarUrl || "",
            }}
          />
        </div>
      </div>
    </div>
  );
}
