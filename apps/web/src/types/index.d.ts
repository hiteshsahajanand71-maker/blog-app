type Admin = {
    id: string;
    created_at: string;
    email: string;
    name: string;
}
type Member = {
    id: string;
    created_by: string;
    email: string;
    first_name: string;
    last_name: string;
}

type Blog = {
    id: string;
    created_at: string;
    email: string;
    name: string;
}


interface AuthUser {
  id: string;
  email: string;
}

interface AuthContextType {
  user: AuthUser | null;
  admin: Admin | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (data: FormData) => Promise<{ error: Error | null; authenticated: boolean }>;
  signOut: () => Promise<void>;
  refreshAdmin: () => Promise<void>;
}