// components/blogs-table/columns.tsx

import { ColumnDef } from "@tanstack/react-table"

export const columns: ColumnDef<Blog>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },

  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      return row.original.name ?? "-"
    },
  },

  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => {
      return row.original.description ?? "-"
    },
  },

  {
    accessorKey: "content",
    header: "Content",
    cell: ({ row }) => {
      const content = row.original.content ?? ""

      return content.length > 80
        ? `${content.slice(0, 80)}...`
        : content
    },
  },

  {
    accessorKey: "created_by",
    header: "Created By",
    cell: ({ row }) => {
      return row.original.created_by ?? "-"
    },
  },

  {
    accessorKey: "created_at",
    header: "Created At",
    cell: ({ row }) => {
      return new Date(
        row.original.created_at
      ).toLocaleDateString()
    },
  },
]