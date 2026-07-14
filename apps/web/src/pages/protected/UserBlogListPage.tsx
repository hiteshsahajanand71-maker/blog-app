import { useQuery } from "@tanstack/react-query";
import { api } from "@/utils/api";
import { useAuth } from "@/contexts/AuthContext";
import BlogsList from "@/components/user/BlogsList";

export default function UserBlogListPage() {
  const { user } = useAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ["blogs"],
    queryFn: () => api.getBlogs(),
    enabled: !!user,
  });


  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted">Loading...</div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted">
        <div className="text-center">
          <h2 className="mb-2 text-xl font-semibold">Failed to load blogs</h2>
          <p className="text-muted-foreground">Please try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl p-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">All Blogs</h1>
        <p className="text-muted-foreground">Browse posts available to you.</p>
      </div>

      <BlogsList blogs={(data ?? []) as any[]} />
    </div>
  );
}



