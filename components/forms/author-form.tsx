"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { GetAuthorById, CreateAuthor, UpdateAuthor } from "@/service/author/author.service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FieldLabel, FieldError } from "@/components/ui/field"
import { useEffect } from "react"

const authorSchema = z.object({
  penulis_buku: z.string().min(1, "Name is required"),
  alamat: z.string().min(1, "Address is required"),
  email_penulis: z.string().email("Invalid email address"),
  deskripsi: z.string().min(1, "Description is required"),
})

type AuthorFormValues = z.infer<typeof authorSchema>

interface AuthorFormProps {
  authorId?: string | null
  onSuccess?: () => void
  onCancel?: () => void
}

export function AuthorForm({ authorId, onSuccess, onCancel }: AuthorFormProps) {
  const queryClient = useQueryClient()
  const isEditing = !!authorId

  const { data: initialData, isLoading: isFetching } = useQuery({
    queryKey: ["author", authorId],
    queryFn: () => GetAuthorById(authorId!),
    enabled: isEditing,
  })

  const form = useForm<AuthorFormValues>({
    resolver: zodResolver(authorSchema),
    defaultValues: {
      penulis_buku: "",
      alamat: "",
      email_penulis: "",
      deskripsi: "",
    },
  })

  useEffect(() => {
    if (initialData) {
      form.reset({
        penulis_buku: initialData.penulis_buku,
        alamat: initialData.alamat,
        email_penulis: initialData.email_penulis,
        deskripsi: initialData.deskripsi,
      })
    }
  }, [initialData, form])

  const createMutation = useMutation({
    mutationFn: CreateAuthor,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authors"] })
      onSuccess?.()
    },
  })

  const updateMutation = useMutation({
    mutationFn: (data: AuthorFormValues) => UpdateAuthor({ id: authorId!, ...data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authors"] })
      queryClient.invalidateQueries({ queryKey: ["author", authorId] })
      onSuccess?.()
    },
  })

  const isPending = createMutation.isPending || updateMutation.isPending

  const onSubmit = (data: AuthorFormValues) => {
    if (isEditing) {
      updateMutation.mutate(data)
    } else {
      createMutation.mutate(data)
    }
  }

  if (isEditing && isFetching) {
    return <div className="p-4 text-center">Loading...</div>
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-4">
        <div>
          <FieldLabel>Author Name</FieldLabel>
          <Input
            {...form.register("penulis_buku")}
            placeholder="e.g. J.K. Rowling"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.penulis_buku]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Email</FieldLabel>
          <Input
            type="email"
            {...form.register("email_penulis")}
            placeholder="author@example.com"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.email_penulis]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Address</FieldLabel>
          <Input
            {...form.register("alamat")}
            placeholder="Author's address"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.alamat]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Description</FieldLabel>
          <Input
            {...form.register("deskripsi")}
            placeholder="Brief description"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.deskripsi]} className="mt-1" />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  )
}
