type Admin = {
    id: string;
    created_at: string;
    email: string;
    name: string;
}

type User = {
  id: number
  created_at: string
  first_name: string | null
  last_name: string | null
  email: string
}

type Blog = {
  id: number
  created_at: string
  name: string | null
  description: string | null
  created_by: number | null
  content: string | null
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
  signUp: (data: UserSignupData) => any;
  adminSignIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  adminSignUp: (data: AdminSignupData) => any;
  signOut: () => Promise<void>;
  adminSignOut: () => Promise<void>;
}