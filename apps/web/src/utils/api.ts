const API_BASE_URL = (import.meta as any).env.VITE_API_BASE_URL || "http://localhost:3001";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const isFormData = options?.body instanceof FormData;
  const res = await fetch(`${API_BASE_URL}/api${path}`, {
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(options?.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed with status ${res.status}`;
    try {
      const body = await res.json();
      if (body?.message) message = body.message;
    } catch {}
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export interface LoginResult {
  token: string;
  user: any;
}
export interface AdminLoginResult {
  token: string;
  admin: any;
}

export interface UserSignupData {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}

export interface AdminSignupData {
  name: string;
  email: string;
  password: string;
}

export const api = {
  userLogin: (email: string, password: string) =>
    request<LoginResult>("/users/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  userSignup: (data: UserSignupData) =>
    request<LoginResult>("/users/signup", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  userSignout: () =>
    request<{ message: string }>("/users/signout", {
      method: "POST",
    }),

  getBlogs: () =>
    request<any[]>("/users/list"),

  adminLogin: (email: string, password: string) =>
    request<AdminLoginResult>("/admins/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  adminSignup: (data: AdminSignupData) =>
    request<AdminLoginResult>("/admins/signup", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  adminSignout: () =>
    request<{ message: string }>("/admins/signout", {
      method: "POST",
    }),
  createBlog: (data: Omit<Blog, "id" | "created_at" | "created_by">) =>
    request<{ message: string }>("/admins/blogs/create", {
      method: "POST",
      body: JSON.stringify(data),
    }),
    createUser: (data: Omit<User, "id" | "created_at">) =>
    request<{ message: string }>("/admins/users/create", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};