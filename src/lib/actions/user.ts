"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { users } from "@/lib/db/schema";
import { validateRequest } from "@/lib/auth/validate";
import { z } from "zod";

import { getCloudflareContext } from "@opennextjs/cloudflare";

const updateProfileSchema = z.object({
  username: z.string().min(3).max(20).optional(),
  bio: z.string().max(160).nullable().optional(),
  avatarUrl: z.string().url().nullable().optional().or(z.literal("")),
});

export async function updateProfile(formData: FormData) {
  const { env } = getCloudflareContext();
  const { user } = await validateRequest(env);

  if (!user) {
    throw new Error("Unauthorized");
  }

  const rawData = {
    username: formData.get("username") as string,
    bio: formData.get("bio") as string,
    avatarUrl: formData.get("avatarUrl") as string,
  };

  const validatedData = updateProfileSchema.parse(rawData);
  const db = getDb(env);

  try {
    await db
      .update(users)
      .set({
        ...(validatedData.username && { username: validatedData.username }),
        ...(validatedData.bio !== undefined && { bio: validatedData.bio }),
        ...(validatedData.avatarUrl !== undefined && { avatarUrl: validatedData.avatarUrl }),
        updatedAt: new Date(),
      })
      .where(eq(users.id, user.id));

    revalidatePath(`/profile/${validatedData.username || user.username}`);
    revalidatePath("/settings");
    
    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
    console.error("Failed to update profile:", error);
    if (errorMessage.includes("UNIQUE constraint failed: users.username")) {
      throw new Error("Username already taken");
    }
    throw new Error("Failed to update profile");
  }
}
