import { getDb } from "@/lib/db/client";
import { prompts, categories, users, likes, bookmarks } from "@/lib/db/schema";
import { eq, like, or, and, desc, sql } from "drizzle-orm";

const ITEMS_PER_PAGE = 12;

export async function getPromptsWithSocial({
  db,
  userId = null,
  q,
  categorySlug,
  profileUserId,
  onlyBookmarked = false,
  onlyLiked = false,
  page = 1,
}: {
  db: ReturnType<typeof getDb>;
  userId?: string | null;
  q?: string;
  categorySlug?: string;
  profileUserId?: string;
  onlyBookmarked?: boolean;
  onlyLiked?: boolean;
  page?: number;
}) {
  const offset = (page - 1) * ITEMS_PER_PAGE;

  const filters = [];
  if (q) {
    const filter = or(
      like(prompts.title, `%${q}%`),
      like(prompts.content, `%${q}%`)
    );
    filters.push(filter);
  }
  if (categorySlug && categorySlug !== "all") {
    filters.push(eq(categories.slug, categorySlug));
  }
  if (profileUserId) {
    filters.push(eq(prompts.userId, profileUserId));
  }

  const whereClause = filters.length > 0 ? and(...filters) : undefined;

  // Subqueries for counts
  const likesCountSub = db
    .select({
      promptId: likes.promptId,
      count: sql<number>`count(*)`.as("likes_count"),
    })
    .from(likes)
    .groupBy(likes.promptId)
    .as("likes_count_sub");

  const bookmarksCountSub = db
    .select({
      promptId: bookmarks.promptId,
      count: sql<number>`count(*)`.as("bookmarks_count"),
    })
    .from(bookmarks)
    .groupBy(bookmarks.promptId)
    .as("bookmarks_count_sub");

  const userLikedSub = userId 
    ? db
        .select({ promptId: likes.promptId, isLiked: sql<boolean>`1`.as("is_liked") })
        .from(likes)
        .where(eq(likes.userId, userId))
        .as("user_liked_sub")
    : null;

  const userBookmarkedSub = userId 
    ? db
        .select({ promptId: bookmarks.promptId, isBookmarked: sql<boolean>`1`.as("is_bookmarked") })
        .from(bookmarks)
        .where(eq(bookmarks.userId, userId))
        .as("user_bookmarked_sub")
    : null;

  let query = db
    .select({
      id: prompts.id,
      title: prompts.title,
      content: prompts.content,
      description: prompts.description,
      category: categories.name,
      username: users.username,
      authorAvatar: users.avatarUrl,
      likesCount: sql<number>`coalesce(${likesCountSub.count}, 0)`,
      bookmarksCount: sql<number>`coalesce(${bookmarksCountSub.count}, 0)`,
      isLiked: userLikedSub ? sql<boolean>`coalesce(${userLikedSub.isLiked}, 0)` : sql<boolean>`0`,
      isBookmarked: userBookmarkedSub ? sql<boolean>`coalesce(${userBookmarkedSub.isBookmarked}, 0)` : sql<boolean>`0`,
      createdAt: prompts.createdAt,
    })
    .from(prompts)
    .innerJoin(categories, eq(prompts.categoryId, categories.id))
    .innerJoin(users, eq(prompts.userId, users.id))
    .leftJoin(likesCountSub, eq(prompts.id, likesCountSub.promptId))
    .leftJoin(bookmarksCountSub, eq(prompts.id, bookmarksCountSub.promptId));

  if (userLikedSub) {
    query = query.leftJoin(userLikedSub, eq(prompts.id, userLikedSub.promptId));
  }
  if (userBookmarkedSub) {
    query = query.leftJoin(userBookmarkedSub, eq(prompts.id, userBookmarkedSub.promptId));
  }

  // Handle "Only Bookmarked" or "Only Liked" filtering
  if (onlyBookmarked && userId) {
    // Only return prompts current user has bookmarked
    query = query.innerJoin(bookmarks, and(eq(bookmarks.promptId, prompts.id), eq(bookmarks.userId, userId)));
  }
  if (onlyLiked && userId) {
    // Only return prompts current user has liked
    query = query.innerJoin(likes, and(eq(likes.promptId, prompts.id), eq(likes.userId, userId)));
  }

  // Count query
  let countQuery = db
    .select({ count: sql<number>`count(*)` })
    .from(prompts)
    .innerJoin(categories, eq(prompts.categoryId, categories.id));

  if (onlyBookmarked && userId) {
    countQuery = countQuery.innerJoin(bookmarks, and(eq(bookmarks.promptId, prompts.id), eq(bookmarks.userId, userId)));
  }
  if (onlyLiked && userId) {
    countQuery = countQuery.innerJoin(likes, and(eq(likes.promptId, prompts.id), eq(likes.userId, userId)));
  }

  if (whereClause) {
    // @ts-expect-error - Drizzle builder
    query = query.where(whereClause);
    // @ts-expect-error - Drizzle builder
    countQuery = countQuery.where(whereClause);
  }

  const [data, totalCountResult] = await Promise.all([
    query.orderBy(desc(prompts.createdAt)).limit(ITEMS_PER_PAGE).offset(offset),
    countQuery
  ]);

  const totalCount = totalCountResult[0]?.count || 0;
  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

  return { data, totalPages };
}

export async function getUserByUsername(db: ReturnType<typeof getDb>, username: string) {
  const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
  return result[0] || null;
}

export async function getUserStats(db: ReturnType<typeof getDb>, userId: string) {
  const [promptsCount, likesCount, bookmarksCount] = await Promise.all([
    db.select({ count: sql<number>`count(*)` }).from(prompts).where(eq(prompts.userId, userId)),
    db.select({ count: sql<number>`count(*)` }).from(likes).where(eq(likes.userId, userId)),
    db.select({ count: sql<number>`count(*)` }).from(bookmarks).where(eq(bookmarks.userId, userId)),
  ]);

  return {
    totalPrompts: promptsCount[0]?.count || 0,
    totalLikes: likesCount[0]?.count || 0,
    totalBookmarks: bookmarksCount[0]?.count || 0,
  };
}

export async function getGlobalActivity(db: ReturnType<typeof getDb>, limit = 20) {
  const [recentLikes, recentBookmarks] = await Promise.all([
    db
      .select({
        type: sql<string>`'like'`,
        userId: likes.userId,
        username: users.username,
        promptId: likes.promptId,
        promptTitle: prompts.title,
        createdAt: likes.createdAt,
      })
      .from(likes)
      .innerJoin(users, eq(likes.userId, users.id))
      .innerJoin(prompts, eq(likes.promptId, prompts.id))
      .orderBy(desc(likes.createdAt))
      .limit(limit),
    db
      .select({
        type: sql<string>`'bookmark'`,
        userId: bookmarks.userId,
        username: users.username,
        promptId: bookmarks.promptId,
        promptTitle: prompts.title,
        createdAt: bookmarks.createdAt,
      })
      .from(bookmarks)
      .innerJoin(users, eq(bookmarks.userId, users.id))
      .innerJoin(prompts, eq(bookmarks.promptId, prompts.id))
      .orderBy(desc(bookmarks.createdAt))
      .limit(limit),
  ]);

  // Merge and sort
  const combined = [...recentLikes, ...recentBookmarks].sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
  );

  return combined.slice(0, limit);
}
