"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { publisherService } from "@/service/publisher/publisher.service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FieldLabel, FieldError } from "@/components/ui/field"
import { useEffect } from "react"

const publisherSchema = z.object({
  penerbit_buku: z.string().min(1, "Publisher name is required"),
  alamat_penerbit: z.string().min(1, "Address is required"),
  telp_penerbit: z.string().optional(),
  email_penerbit: z.string().email("Invalid email address"),
  deskripsi: z.string().optional(),
})

type PublisherFormValues = z.infer<typeof publisherSchema>

interface PublisherFormProps {
  publisherId?: string | null
  onSuccess?: () => void
  onCancel?: () => void
}

export function PublisherForm({ publisherId, onSuccess, onCancel }: PublisherFormProps) {
  const queryClient = useQueryClient()
  const isEditing = !!publisherId

  const { data: initialData, isLoading: isFetching } = useQuery({
    queryKey: ["publisher", publisherId],
    queryFn: () => publisherService.getById(publisherId!),
    enabled: isEditing,
  })

  const form = useForm<PublisherFormValues>({
    resolver: zodResolver(publisherSchema),
    defaultValues: {
      penerbit_buku: "",
      alamat_penerbit: "",
      telp_penerbit: "",
      email_penerbit: "",
      deskripsi: "",
    },
  })

  useEffect(() => {
    if (initialData) {
      form.reset({
        penerbit_buku: initialData.penerbit_buku,
        alamat_penerbit: initialData.alamat_penerbit,
        telp_penerbit: initialData.telp_penerbit || "",
        email_penerbit: initialData.email_penerbit,
        deskripsi: initialData.deskripsi || "",
      })
    }
  }, [initialData, form])

  const createMutation = useMutation({
    mutationFn: (data: any) => publisherService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publishers"] })
      onSuccess?.()
    },
  })

  const updateMutation = useMutation({
    mutationFn: (data: any) =>
      publisherService.update({ id: publisherId!, ...data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publishers"] })
      queryClient.invalidateQueries({ queryKey: ["publisher", publisherId] })
      onSuccess?.()
    },
  })

  const isPending = createMutation.isPending || updateMutation.isPending

  const onSubmit = (data: PublisherFormValues) => {
    const payload = {
      ...data,
      telp_penerbit: data.telp_penerbit || null,
      deskripsi: data.deskripsi || null,
    }
    
    if (isEditing) {
      updateMutation.mutate(payload)
    } else {
      createMutation.mutate(payload)
    }
  }

  if (isEditing && isFetching) {
    return <div className="p-4 text-center">Loading...</div>
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-4">
        <div>
          <FieldLabel>Publisher Name</FieldLabel>
          <Input
            {...form.register("penerbit_buku")}
            placeholder="e.g. Penguin Books"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.penerbit_buku]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Email</FieldLabel>
          <Input
            type="email"
            {...form.register("email_penerbit")}
            placeholder="contact@publisher.com"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.email_penerbit]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Phone (Optional)</FieldLabel>
          <Input
            {...form.register("telp_penerbit")}
            placeholder="+1234567890"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.telp_penerbit]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Address</FieldLabel>
          <Input
            {...form.register("alamat_penerbit")}
            placeholder="Publisher address"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.alamat_penerbit]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Description (Optional)</FieldLabel>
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
