import { Lucia } from "lucia";
import { DrizzleSQLiteAdapter } from "@lucia-auth/adapter-drizzle";
import { sessions, users } from "../db/schema";
import { drizzle } from "drizzle-orm/d1";

export function initializeLucia(db: ReturnType<typeof drizzle>) {
  const adapter = new DrizzleSQLiteAdapter(db, sessions, users);
  
  return new Lucia(adapter, {
    sessionCookie: {
      attributes: {
        secure: true, // required for Cloudflare
      },
    },
    getUserAttributes: (attributes) => {
      return {
        username: attributes.username,
        email: attributes.email,
      };
    },
  });
}

declare module "lucia" {
  interface Register {
    Lucia: ReturnType<typeof initializeLucia>;
    DatabaseUserAttributes: {
      username: string;
      email: string;
    };
  }
}
