import { Card } from "@/components/ui/card";
import type { Blog } from "@/types/blog";

export default function BlogsList({ blogs }: { blogs: Blog[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {blogs.map((b) => (
        <Card key={b.id} className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">{b.name ?? "Untitled"}</h2>
              {b.description ? <p className="mt-1 text-sm text-muted-foreground">{b.description}</p> : null}
            </div>
          </div>
          {/* contents can be any JSON; render minimal info */}
          <div className="mt-3 text-xs text-muted-foreground">
            <span className="font-medium">ID:</span> {b.id}
          </div>
        </Card>
      ))}

      {blogs.length === 0 ? (
        <div className="col-span-full rounded-md border bg-card p-6 text-center text-muted-foreground">
          No blogs found.
        </div>
      ) : null}
    </div>
  );
}

