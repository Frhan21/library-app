"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { loanService } from "@/service/loan/loan.service"
import { DataTable, Column } from "@/components/shared/data-table"
import { Loans } from "@/types/loans"
import { Button } from "@/components/ui/button"
import { Edit2, Trash2, Eye } from "lucide-react"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { LoanForm } from "@/components/forms/loan-form"
import { StatusBadge } from "@/components/shared/status-badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useRouter } from "next/navigation"

export function LoanTable() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [search, setSearch] = useState("")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  const { data: loans = [], isLoading } = useQuery({
    queryKey: ["loans"],
    queryFn: () => loanService.getAll(),
  })

  // Determine status (mocked since the backend doesn't provide status directly in Loans)
  const getStatus = (loan: Loans) => {
    const returnDate = new Date(loan.tgl_harus_kembali)
    const today = new Date()
    if (today > returnDate) return "Late"
    return "Borrowed"
  }

  const filteredLoans = loans.filter((loan) =>
    loan.id_anggota?.toLowerCase().includes(search.toLowerCase())
  )

  const deleteMutation = useMutation({
    mutationFn: loanService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["loans"] })
      setDeletingId(null)
    },
  })

  const handleEdit = (id: string) => {
    setEditingId(id)
    setIsFormOpen(true)
  }

  const handleDelete = (id: string) => {
    setDeletingId(id)
  }

  const closeForm = () => {
    setIsFormOpen(false)
    setTimeout(() => setEditingId(null), 200)
  }

  const columns: Column<Loans>[] = [
    { key: "id_anggota", title: "Member ID" },
    { key: "tgl_pinjam", title: "Borrow Date" },
    { key: "tgl_harus_kembali", title: "Return Date" },
    { key: "jaminan", title: "Guarantee" },
    {
      key: "status",
      title: "Status",
      render: (item) => <StatusBadge status={getStatus(item)} />,
    },
    {
      key: "actions",
      title: "Actions",
      render: (item) => (
        <div className="flex items-center gap-2 justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push(`/dashboard/loans/${item.id}`)}
            title="View Details"
          >
            <Eye className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleEdit(item.id)}
            title="Edit"
          >
            <Edit2 className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => handleDelete(item.id)}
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
      <div className="flex justify-end">
        <Button onClick={() => setIsFormOpen(true)}>Create Loan</Button>
      </div>

      <DataTable
        columns={columns}
        data={filteredLoans}
        isLoading={isLoading}
        onSearch={setSearch}
        searchPlaceholder="Search by member ID..."
      />

      <ConfirmDialog
        open={!!deletingId}
        onOpenChange={(open) => !open && setDeletingId(null)}
        title="Delete Loan"
        description="Are you sure you want to delete this loan record? This action cannot be undone."
        onConfirm={() => deletingId && deleteMutation.mutate({ id: deletingId })}
        variant="destructive"
      />

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Loan" : "Create Loan"}</DialogTitle>
          </DialogHeader>
          <LoanForm
            loanId={editingId}
            onSuccess={closeForm}
            onCancel={closeForm}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
