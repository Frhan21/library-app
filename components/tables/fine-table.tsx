"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { fineService } from "@/service/fine/fine.service"
import { DataTable, Column } from "@/components/shared/data-table"
import { Fines } from "@/types/fines"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { StatusBadge } from "@/components/shared/status-badge"

export function FineTable() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState("")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const { data: fines = [], isLoading } = useQuery({
    queryKey: ["fines"],
    queryFn: () => fineService.getAll(),
  })

  const filteredFines = fines.filter((fine) =>
    fine.id_anggota?.toLowerCase().includes(search.toLowerCase())
  )

  const deleteMutation = useMutation({
    mutationFn: fineService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fines"] })
      setDeletingId(null)
    },
  })

  const handleDelete = (id: string) => {
    setDeletingId(id)
  }

  const columns: Column<Fines>[] = [
    { key: "id_denda", title: "Fine ID" },
    { key: "id_anggota", title: "Member ID" },
    { key: "id_peminjaman", title: "Loan ID" },
    { 
      key: "jumlah_denda", 
      title: "Amount",
      render: (item) => `Rp ${item.jumlah_denda.toLocaleString('id-ID')}`
    },
    { key: "tgl_pinjam", title: "Borrow Date" },
    { key: "tgl_kembali", title: "Returned Date", render: (item) => item.tgl_kembali || "-" },
    {
      key: "status",
      title: "Status",
      render: (item) => <StatusBadge status={item.tgl_kembali ? "Paid" : "Unpaid"} type={item.tgl_kembali ? "success" : "danger"} />
    },
    {
      key: "actions",
      title: "Actions",
      render: (item) => (
        <div className="flex items-center gap-2 justify-end">
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => handleDelete(item.id_denda)}
            title="Delete"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      <DataTable
        columns={columns}
        data={filteredFines}
        isLoading={isLoading}
        onSearch={setSearch}
        searchPlaceholder="Search by member ID..."
      />

      <ConfirmDialog
        open={!!deletingId}
        onOpenChange={(open) => !open && setDeletingId(null)}
        title="Delete Fine Record"
        description="Are you sure you want to delete this fine record? This action cannot be undone."
        onConfirm={() => deletingId && deleteMutation.mutate({ id: deletingId })}
        variant="destructive"
      />
    </div>
  )
}
