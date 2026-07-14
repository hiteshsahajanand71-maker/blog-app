import type { CookieOptions, Request, Response } from "express";
import { supabase } from "../supabase";

type AuthUser = {
  id: string;
  email: string;
};

export const SESSION_COOKIE_NAME = "sessionToken";
export const REFRESH_COOKIE_NAME = "refreshToken";
export const REFRESH_COOKIE_MAX_AGE = 1000 * 60 * 60 * 24 * 30;

export function getCookieOptions(maxAge?: number): CookieOptions {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    ...(maxAge ? { maxAge } : {}),
  };
}

export function setSessionCookies(
  res: Response,
  session: { access_token: string; refresh_token: string; expires_in?: number }
) {
  const accessMaxAge = session.expires_in ? session.expires_in * 1000 : 1000 * 60 * 60;

  res.cookie(
    SESSION_COOKIE_NAME,
    session.access_token,
    getCookieOptions(accessMaxAge)
  );
  res.cookie(
    REFRESH_COOKIE_NAME,
    session.refresh_token,
    getCookieOptions(REFRESH_COOKIE_MAX_AGE)
  );
}

export function clearSessionCookies(res: Response) {
  res.clearCookie(SESSION_COOKIE_NAME, getCookieOptions());
  res.clearCookie(REFRESH_COOKIE_NAME, getCookieOptions());
}

export function toAuthUser(user: { id: string; email?: string | null }): AuthUser {
  return {
    id: user.id,
    email: user.email ?? "",
  };
}

export async function getAdminByUserId(adminId: string) {
  const { data: admin, error } = await supabase
    .from("admins")
    .select("*")
    .eq("id", adminId)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return admin;
}

export async function getUserByUserId(userId: string) {
  const { data: user, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return user;
}
