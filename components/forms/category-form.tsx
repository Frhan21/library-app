"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { categoryService } from "@/service/category/category.service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel, FieldError, FieldDescription } from "@/components/ui/field"
import { useEffect } from "react"

const categorySchema = z.object({
  jenis_buku: z.string().min(1, "Category type is required"),
  deskripsi: z.string().min(1, "Description is required"),
})

type CategoryFormValues = z.infer<typeof categorySchema>

interface CategoryFormProps {
  categoryId?: string | null
  onSuccess?: () => void
  onCancel?: () => void
}

export function CategoryForm({ categoryId, onSuccess, onCancel }: CategoryFormProps) {
  const queryClient = useQueryClient()
  const isEditing = !!categoryId

  const { data: initialData, isLoading: isFetching } = useQuery({
    queryKey: ["category", categoryId],
    queryFn: () => categoryService.getById(categoryId!),
    enabled: isEditing,
  })

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      jenis_buku: "",
      deskripsi: "",
    },
  })

  useEffect(() => {
    if (initialData) {
      form.reset({
        jenis_buku: initialData.jenis_buku,
        deskripsi: initialData.deskripsi,
      })
    }
  }, [initialData, form])

  const createMutation = useMutation({
    mutationFn: categoryService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] })
      onSuccess?.()
    },
  })

  const updateMutation = useMutation({
    mutationFn: (data: CategoryFormValues) => categoryService.update({ id: categoryId!, ...data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] })
      queryClient.invalidateQueries({ queryKey: ["category", categoryId] })
      onSuccess?.()
    },
  })

  const isPending = createMutation.isPending || updateMutation.isPending

  const onSubmit = (data: CategoryFormValues) => {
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
          <FieldLabel>Category Type</FieldLabel>
          <Input
            {...form.register("jenis_buku")}
            placeholder="e.g. Science Fiction"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.jenis_buku]} className="mt-1" />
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
