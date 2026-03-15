"use server";

import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getDb } from "@/lib/db/client";
import { likes, bookmarks } from "@/lib/db/schema";
import { validateRequest } from "@/lib/auth/validate";
import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function toggleLike(promptId: string) {
  const { env } = await getCloudflareContext();
  const { user } = await validateRequest(env);

  if (!user) {
    throw new Error("You must be logged in to like a prompt");
  }

  const db = getDb(env);

  const existingLike = await db
    .select()
    .from(likes)
    .where(and(eq(likes.userId, user.id), eq(likes.promptId, promptId)))
    .get();

  if (existingLike) {
    await db
      .delete(likes)
      .where(and(eq(likes.userId, user.id), eq(likes.promptId, promptId)));
  } else {
    await db.insert(likes).values({
      userId: user.id,
      promptId: promptId,
    });
  }

  revalidatePath("/explore");
  revalidatePath(`/prompts/${promptId}`);
  return { success: true, liked: !existingLike };
}

export async function toggleBookmark(promptId: string) {
  const { env } = await getCloudflareContext();
  const { user } = await validateRequest(env);

  if (!user) {
    throw new Error("You must be logged in to bookmark a prompt");
  }

  const db = getDb(env);

  const existingBookmark = await db
    .select()
    .from(bookmarks)
    .where(and(eq(bookmarks.userId, user.id), eq(bookmarks.promptId, promptId)))
    .get();

  if (existingBookmark) {
    await db
      .delete(bookmarks)
      .where(and(eq(bookmarks.userId, user.id), eq(bookmarks.promptId, promptId)));
  } else {
    await db.insert(bookmarks).values({
      userId: user.id,
      promptId: promptId,
      createdAt: new Date(),
    });
  }

  revalidatePath("/explore");
  revalidatePath(`/prompts/${promptId}`);
  revalidatePath("/bookmarks");
  return { success: true, bookmarked: !existingBookmark };
}
