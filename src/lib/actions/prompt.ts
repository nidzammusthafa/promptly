"use server";

import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getDb } from "@/lib/db/client";
import { prompts } from "@/lib/db/schema";
import { redirect } from "next/navigation";
import { z } from "zod";

const promptSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  content: z.string().min(10, "Prompt content must be at least 10 characters"),
  description: z.string().optional(),
  categoryId: z.string().min(1, "Please select a category"),
});

export async function createPrompt(formData: FormData) {
  const { env } = await getCloudflareContext();
  const db = getDb(env);

  const rawData = {
    title: formData.get("title") as string,
    content: formData.get("content") as string,
    description: formData.get("description") as string,
    categoryId: formData.get("categoryId") as string,
  };

  const validation = promptSchema.safeParse(rawData);
  
  if (!validation.success) {
    // Ideally we would return errors to the UI component
    // For now, let's throw a more descriptive error or handle it
    throw new Error(validation.error.issues[0].message);
  }

  const validatedData = validation.data;

  try {
    // TODO: In Phase 4, replace this with actual auth session
    // Using 'user-1' which was created during our seeding phase
    const userId = "user-1"; 

    await db.insert(prompts).values({
      id: crypto.randomUUID(),
      title: validatedData.title,
      content: validatedData.content,
      description: validatedData.description || null,
      categoryId: validatedData.categoryId,
      userId: userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error("Failed to create prompt:", error);
    if (error instanceof Error && error.message.includes("FOREIGN KEY")) {
      throw new Error("Invalid User or Category reference. Please ensure the database is seeded.");
    }
    throw new Error("Failed to save prompt to database");
  }

  redirect("/");
}
