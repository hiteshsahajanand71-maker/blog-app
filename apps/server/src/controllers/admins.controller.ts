import type { Request, Response } from "express";
import { supabase } from "../supabase";
import { getAdminByUserId, setSessionCookies, toAuthUser } from "../utils";

export async function adminSignup(req: Request, res: Response) {
  const { name, email, password } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ message: "email, password, and name are required" });
  }

  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return res.status(400).json({ message: error.message });

  if (data.user) {
    const { error: adminError } = await supabase.from("admins").insert({
      id: data.user.id,
      name,
      email,
      password,
    });

    if (adminError) return res.status(500).json({ message: adminError.message });
  }

  const signInResult = await supabase.auth.signInWithPassword({ email, password });

  if (signInResult.error || !signInResult.data.session || !signInResult.data.user) {
    return res.status(201).json({
      message: "Account created. Please sign in to continue.",
      user: null,
      admin: null,
      authenticated: false,
    });
  }

  setSessionCookies(res, signInResult.data.session);
  const admin = await getAdminByUserId(signInResult.data.user.id);

  return res.status(201).json({
    message: "Admin Account created successfully.",
    user: toAuthUser(signInResult.data.user),
    admin,
    authenticated: true,
  });
}

export async function adminLogin(req: Request, res: Response) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return res.status(401).json({ message: error.message });

  if (!data.session || !data.user) {
    return res.status(401).json({ message: "Unable to create session" });
  }

  setSessionCookies(res, data.session);
  const admin = await getAdminByUserId(data.user.id);

  return res.json({ user: toAuthUser(data.user), admin, authenticated: true });
}