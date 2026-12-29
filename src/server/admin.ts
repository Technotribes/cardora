import "server-only";
import { cache } from "react";
import { eq } from "drizzle-orm";
import { env } from "@/env";
import { db } from "@/server/db";
import { user } from "@/server/db/schema/auth";

const normalizeEmail = (email: string) => email.trim().toLowerCase();

const adminEmails = new Set(
  (env.ADMIN_EMAILS ?? "").split(",").map(normalizeEmail).filter(Boolean),
);

export function isAdminEmail(email: string | null | undefined) {
  return !!email && adminEmails.has(normalizeEmail(email));
}

export const isAdminUserId = cache(async (userId: string) => {
  if (adminEmails.size === 0) return false;
  const [owner] = await db
    .select({ email: user.email })
    .from(user)
    .where(eq(user.id, userId))
    .limit(1);
  return isAdminEmail(owner?.email);
});

export function withAdminAccess<T extends { isPaid: boolean }>(
  invite: T,
  isAdmin: boolean,
): T {
  return isAdmin ? { ...invite, isPaid: true } : invite;
}
