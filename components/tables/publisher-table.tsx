"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { publisherService } from "@/service/publisher/publisher.service"
import { DataTable, Column } from "@/components/shared/data-table"
import { Publisher } from "@/types/publisher"
import { Button } from "@/components/ui/button"
import { Edit2, Trash2 } from "lucide-react"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { PublisherForm } from "@/components/forms/publisher-form"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function PublisherTable() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState("")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  const { data: publishers = [], isLoading } = useQuery({
    queryKey: ["publishers"],
    queryFn: () => publisherService.getAll(),
  })

  const filteredPublishers = publishers.filter((publisher) =>
    publisher.penerbit_buku?.toLowerCase().includes(search.toLowerCase())
  )

  const deleteMutation = useMutation({
    mutationFn: publisherService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publishers"] })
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

  const columns: Column<Publisher>[] = [
    { key: "penerbit_buku", title: "Publisher Name" },
    { key: "email_penerbit", title: "Email" },
    { key: "telp_penerbit", title: "Phone" },
    { key: "alamat_penerbit", title: "Address" },
    {
      key: "actions",
      title: "Actions",
      render: (item) => (
        <div className="flex items-center gap-2 justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleEdit(item.id)}
          >
            <Edit2 className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => handleDelete(item.id)}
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
        <Button onClick={() => setIsFormOpen(true)}>Add Publisher</Button>
      </div>

      <DataTable
        columns={columns}
        data={filteredPublishers}
        isLoading={isLoading}
        onSearch={setSearch}
        searchPlaceholder="Search publishers..."
      />

      <ConfirmDialog
        open={!!deletingId}
        onOpenChange={(open) => !open && setDeletingId(null)}
        title="Delete Publisher"
        description="Are you sure you want to delete this publisher? This action cannot be undone."
        onConfirm={() => deletingId && deleteMutation.mutate({ id: deletingId })}
        variant="destructive"
      />

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Publisher" : "Add Publisher"}</DialogTitle>
          </DialogHeader>
          <PublisherForm
            publisherId={editingId}
            onSuccess={closeForm}
            onCancel={closeForm}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
