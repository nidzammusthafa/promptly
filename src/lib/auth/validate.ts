import { getDb } from "@/lib/db/client";
import { initializeLucia } from "@/lib/auth";
import { cookies } from "next/headers";
import { cache } from "react";
import type { Session, User } from "lucia";

export const validateRequest = cache(
  async (env: CloudflareEnv): Promise<{ user: User; session: Session } | { user: null; session: null }> => {
    const db = getDb(env);
    const lucia = initializeLucia(db);
    
    const sessionId = (await cookies()).get(lucia.sessionCookieName)?.value ?? null;
    if (!sessionId) {
      return { user: null, session: null };
    }

    const { user, session } = await lucia.validateSession(sessionId);
    try {
      if (session && session.fresh) {
        const sessionCookie = lucia.createSessionCookie(session.id);
        (await cookies()).set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes);
      }
      if (!session) {
        const sessionCookie = lucia.createBlankSessionCookie();
        (await cookies()).set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes);
      }
    } catch {}
    
    if (!user || !session) {
      return { user: null, session: null };
    }

    return { user, session };
  }
);
