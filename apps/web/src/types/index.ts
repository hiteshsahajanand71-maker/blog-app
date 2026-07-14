export type Admin = {
  id: string;
  created_at: string;
  email: string;
  name: string;
};

export type AuthUser = {
  id: string;
  email: string;
};

export type AuthContextType = {
  user: AuthUser | null;
  admin: Admin | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (data: FormData) => Promise<{ error: Error | null; authenticated: boolean }>;
  signOut: () => Promise<void>;
  refreshAdmin: () => Promise<void>;
};

