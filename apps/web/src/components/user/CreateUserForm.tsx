// components/users-table/create-user-dialog.tsx

"use client"

import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"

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


export function CreateUserForm() {
  const queryClient = useQueryClient()

  const [open, setOpen] = useState(false)

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  })


  const mutation = useMutation({
    mutationFn: api.createUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      })

      setOpen(false)

      setForm({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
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

      <DialogTrigger>
        <Button>
          Create User
        </Button>
      </DialogTrigger>


      <DialogContent>

        <DialogHeader>
          <DialogTitle>
            Create User
          </DialogTitle>
        </DialogHeader>


        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <Input
            placeholder="First Name"
            value={form.first_name}
            onChange={(e) =>
              setForm({
                ...form,
                first_name: e.target.value,
              })
            }
          />


          <Input
            placeholder="Last Name"
            value={form.last_name}
            onChange={(e) =>
              setForm({
                ...form,
                last_name: e.target.value,
              })
            }
          />


          <Input
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />


          <Input
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />


          <Button
            type="submit"
            disabled={mutation.isPending}
          >
            {mutation.isPending
              ? "Creating..."
              : "Create User"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}