// app/users/page.tsx

"use client"

import { CreateUserForm } from "@/components/user/CreateUserForm"
import { DataTable } from "@/components/user/Table"
import { columns } from "@/utils/UserColumns"
import { api } from "@/utils/api"
import { useQuery } from "@tanstack/react-query"

export default function UsersPage() {
  const {
    data: users = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["users"],
    queryFn: api.getBlogs,
  })

  if (isLoading) {
    return (
      <div className="container mx-auto py-10">
        Loading users...
      </div>
    )
  }

  if (isError) {
    return (
      <div className="container mx-auto py-10">
        Failed to load users.
      </div>
    )
  }

  return (
    <div className="container mx-auto py-10">

      <h1 className="text-2xl font-bold mb-6">
        Users
      </h1>
      <CreateUserForm />

      <DataTable
        columns={columns}
        data={users}
      />

    </div>
  )
}