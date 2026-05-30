"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { loanService } from "@/service/loan/loan.service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FieldLabel, FieldError } from "@/components/ui/field"
import { useEffect } from "react"

const loanSchema = z.object({
  id_anggota: z.string().min(1, "Member ID is required"),
  tgl_pinjam: z.string().min(1, "Borrow date is required"),
  tgl_harus_kembali: z.string().min(1, "Return date is required"),
  jaminan: z.string().min(1, "Guarantee is required"),
})

type LoanFormValues = z.infer<typeof loanSchema>

interface LoanFormProps {
  loanId?: string | null
  onSuccess?: () => void
  onCancel?: () => void
}

export function LoanForm({ loanId, onSuccess, onCancel }: LoanFormProps) {
  const queryClient = useQueryClient()
  const isEditing = !!loanId

  const { data: initialData, isLoading: isFetching } = useQuery({
    queryKey: ["loan", loanId],
    queryFn: () => loanService.getById(loanId!),
    enabled: isEditing,
  })

  const form = useForm<LoanFormValues>({
    resolver: zodResolver(loanSchema),
    defaultValues: {
      id_anggota: "",
      tgl_pinjam: new Date().toISOString().split("T")[0],
      tgl_harus_kembali: "",
      jaminan: "",
    },
  })

  useEffect(() => {
    if (initialData) {
      form.reset({
        id_anggota: initialData.anggota.id_anggota,
        tgl_pinjam: initialData.tgl_pinjam,
        tgl_harus_kembali: initialData.tgl_harus_kembali,
        jaminan: initialData.jaminan,
      })
    }
  }, [initialData, form])

  const createMutation = useMutation({
    mutationFn: loanService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["loans"] })
      onSuccess?.()
    },
  })

  const updateMutation = useMutation({
    mutationFn: (data: any) => loanService.update({ id: loanId!, ...data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["loans"] })
      queryClient.invalidateQueries({ queryKey: ["loan", loanId] })
      onSuccess?.()
    },
  })

  const isPending = createMutation.isPending || updateMutation.isPending

  const onSubmit = (data: LoanFormValues) => {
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
          <FieldLabel>Member ID</FieldLabel>
          <Input
            {...form.register("id_anggota")}
            placeholder="M-001"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.id_anggota]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Borrow Date</FieldLabel>
          <Input
            type="date"
            {...form.register("tgl_pinjam")}
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.tgl_pinjam]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Return Date</FieldLabel>
          <Input
            type="date"
            {...form.register("tgl_harus_kembali")}
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.tgl_harus_kembali]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Guarantee (Jaminan)</FieldLabel>
          <Input
            {...form.register("jaminan")}
            placeholder="e.g. KTP"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.jaminan]} className="mt-1" />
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
