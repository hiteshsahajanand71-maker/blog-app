
import type { Request, Response } from "express";
import { supabase } from "../supabase";

type CreateBlogBody = {
  id: string
  name?: string;
  description?: string;
  created_by?: string;
  contents?: unknown;
};

export async function createBlog(req: Request, res: Response) {
  const { name, description, created_by, contents } = req.body as CreateBlogBody;

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "'name' is required and must be a non-empty string" });
  }

  if (!created_by || typeof created_by !== "string" || !created_by.trim()) {
    return res.status(400).json({ message: "'created_by' is required and must be a non-empty string" });
  }

  if (contents === undefined || contents === null) {
    return res.status(400).json({ message: "'contents' is required" });
  }

  try {
    const { data, error } = await supabase
      .from("blogs")
      .insert({ name, description, created_by, contents })
      .select();

    if (error) {
      return res.status(400).json({ message: "Failed to create blog", details: error.message });
    }

    if (!data || data.length === 0) {
      return res.status(500).json({ message: "Blog created!" });
    }

    return res.status(201).json({ data });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown server error";
    return res.status(500).json({ message: "Internal server error", details: message });
  }
}

export async function updateBlog(req: Request, res: Response) {
  const { name, description, contents } = req.body as CreateBlogBody;

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "'name' is required and must be a non-empty string" });
  }

  if (contents === undefined || contents === null) {
    return res.status(400).json({ message: "'contents' is required" });
  }

  try {
    const { data, error } = await supabase
      .from("blogs")
      .update({ name, description, contents })
      .select();

    if (error) {
      return res.status(400).json({ message: "Failed to update blog", details: error.message });
    }

    if (!data || data.length === 0) {
      return res.status(500).json({ message: "Blog updated!" });
    }

    return res.status(201).json({ data });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown server error";
    return res.status(500).json({ message: "Internal server error", details: message });
  }
}


export async function deleteBlog(req: Request, res: Response) {
  const { id } = req.body as CreateBlogBody;

  if (!id) {
    return res.status(400).json({ message: "'id' is required" });
  }

  try {
    const { data, error } = await supabase
      .from("blogs")
      .delete()
      .eq("id", id)
      .select();

    if (error) {
      return res.status(400).json({ message: "Failed to delete blog", details: error.message });
    }

    if (!data || data.length === 0) {
      return res.status(500).json({ message: "Blog deleted!" });
    }

    return res.status(201).json({ data });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown server error";
    return res.status(500).json({ message: "Internal server error", details: message });
  }
}

export async function listBlogs(req: Request, res: Response) {
  try {
    const { data, error } = await supabase
      .from("blogs")
      .select();

    if (error) {
      return res.status(400).json({ message: "Failed to fetch blogs", details: error.message });
    }

    return res.status(201).json({ data });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown server error";
    return res.status(500).json({ message: "Internal server error", details: message });  
  }
}

