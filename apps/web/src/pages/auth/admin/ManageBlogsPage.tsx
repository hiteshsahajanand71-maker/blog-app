
import { useQuery } from "@tanstack/react-query"

import { api } from "@/utils/api"

import { DataTable } from "@/components/blog/Table"
import { columns } from "@/utils/BlogColumns"
import { CreateBlogForm } from "@/components/blog/CreateBlogForm"


export default function BlogsPage() {

  const {
    data: blogs = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["blogs"],
    queryFn: api.getBlogs,
  })


  if (isLoading) {
    return (
      <div className="container mx-auto py-10">
        Loading blogs...
      </div>
    )
  }


  if (isError) {
    return (
      <div className="container mx-auto py-10">
        Failed to load blogs.
      </div>
    )
  }


  return (
    <div className="container mx-auto py-10">

      <h1 className="text-2xl font-bold mb-6">
        Blogs
      </h1>
      <CreateBlogForm />
      <DataTable
        columns={columns}
        data={blogs}
      />

    </div>
  )
}