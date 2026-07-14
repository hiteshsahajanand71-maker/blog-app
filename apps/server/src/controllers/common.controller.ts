import type {  Request, Response } from "express";
import { supabase } from "../supabase";
import { clearSessionCookies, SESSION_COOKIE_NAME } from "../utils";

export async function signout(req: Request, res: Response) {
  const token = req.cookies[SESSION_COOKIE_NAME] as string | undefined;
    
  clearSessionCookies(res);

  if (token) {
    await supabase.auth.admin.signOut(token).catch(() => {});
  }

  return res.json({ message: "Signed out" });
}
