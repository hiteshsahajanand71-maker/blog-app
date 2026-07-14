// components/blogs-table/create-blog-dialog.tsx

"use client"

import { useState } from "react"

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query"

import { api } from "@/utils/api"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"


export function CreateBlogForm() {
  const queryClient = useQueryClient()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    name: "",
    description: "",
    content: "",
  })

  const mutation = useMutation({
    mutationFn: api.createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["blogs"],
      })
      setOpen(false)
      setForm({
        name: "",
        description: "",
        content: "",
      })

    },
  })


  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    mutation.mutate(form)
  }


  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger >
        <Button>
          Create Blog
        </Button>
      </DialogTrigger>


      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Create Blog
          </DialogTitle>
        </DialogHeader>


        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <Input
            placeholder="Blog name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
          />

          <Input
            placeholder="Short description"
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
          />

          <Textarea
            placeholder="Content"
            rows={6}
            value={form.content}
            onChange={(e) =>
              setForm({
                ...form,
                content: e.target.value,
              })
            }
          />

          <Button
            type="submit"
            disabled={mutation.isPending}
          >
            {mutation.isPending
              ? "Creating..."
              : "Create Blog"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}