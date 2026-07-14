import { createContext, useContext, useState, ReactNode } from "react";
import { AdminSignupData, api, UserSignupData } from "@/utils/api";

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState<boolean>(false);


  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      const result = await api.userLogin(email, password);
      setUser(result.user);
      // setAdmin(result.admin);
      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  }

  const signUp = async (data: UserSignupData) => {
    setLoading(true);
    try {
      const result = await api.userSignup(data);
      setUser(result.user);
    } catch (error) {
      return { error: error as Error };
    }
  }

  const adminSignIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      const result = await api.adminLogin(email, password);
      setAdmin(result.admin);
      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  }

  const adminSignUp = async (data: AdminSignupData) => {
    setLoading(true);
    try {
      const result = await api.adminSignup(data);
      setAdmin(result.admin);
      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  }

  const adminSignOut = async () => {
    setLoading(true);
    try {
      await api.adminSignout();
      setUser(null);
      setAdmin(null);
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  }

  const userSignOut = async () => {
    setLoading(true);
    try {
      await api.userSignout();
      setUser(null);
      setAdmin(null);
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  }


  return (
    <AuthContext.Provider
      value={{
        user,
        admin,
        loading,
        signIn: signIn,
        signUp: signUp,
        signOut: userSignOut,
        adminSignIn: adminSignIn,
        adminSignUp: adminSignUp,
        adminSignOut: adminSignOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}


export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return ctx;
}