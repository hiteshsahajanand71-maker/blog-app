import type { Request, Response } from "express";
import { supabase } from "../supabase";
import { getUserByUserId, setSessionCookies, toAuthUser } from "../utils";

export async function userSignup(req: Request, res: Response) {
  const { first_name, last_name, email, password } = req.body;

  if (!email || !password || !first_name || !last_name) {
    return res.status(400).json({
      message: "email, password, first_name, and last_name are required",
    });
  }

  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return res.status(400).json({ message: error.message });

  if (data.user) {
    const { error: userTableError } = await supabase.from("users").insert({
      id: data.user.id, 
      first_name,
      last_name,
      email,
      password, 
    });

    if (userTableError) return res.status(500).json({ message: userTableError.message });
  }

  const signInResult = await supabase.auth.signInWithPassword({ email, password });

  if (signInResult.error || !signInResult.data.session || !signInResult.data.user) {
    return res.status(201).json({
      message: "Account created. Please sign in to continue.",
      user: null,
      profile: null,
      authenticated: false,
    });
  }

  setSessionCookies(res, signInResult.data.session);
  const userProfile = await getUserByUserId(signInResult.data.user.id);

  return res.status(201).json({
    message: "User Account created successfully.",
    user: toAuthUser(signInResult.data.user),
    profile: userProfile,
    authenticated: true,
  });
}

export async function userLogin(req: Request, res: Response) {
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
  const profile = await getUserByUserId(data.user.id);

  return res.json({ user: toAuthUser(data.user), profile, authenticated: true });
}
