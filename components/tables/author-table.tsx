"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { GetAuthor, DeleteAuthor } from "@/service/author/author.service"
import { DataTable, Column } from "@/components/shared/data-table"
import { Author } from "@/types/author"
import { Button } from "@/components/ui/button"
import { Edit2, Trash2 } from "lucide-react"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { AuthorForm } from "@/components/forms/author-form"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function AuthorTable() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState("") // If filtering is needed on client side
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  const { data: authors = [], isLoading } = useQuery({
    queryKey: ["authors"],
    queryFn: GetAuthor,
  })

  // Basic client-side filtering if backend doesn't support ?q=
  const filteredAuthors = authors.filter((author) =>
    author.penulis_buku?.toLowerCase().includes(search.toLowerCase())
  )

  const deleteMutation = useMutation({
    mutationFn: DeleteAuthor,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authors"] })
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

  const columns: Column<Author>[] = [
    { key: "penulis_buku", title: "Author Name" },
    { key: "email_penulis", title: "Email" },
    { key: "deskripsi", title: "Description" },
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
        <Button onClick={() => setIsFormOpen(true)}>Add Author</Button>
      </div>

      <DataTable
        columns={columns}
        data={filteredAuthors}
        isLoading={isLoading}
        onSearch={setSearch}
        searchPlaceholder="Search authors..."
      />

      <ConfirmDialog
        open={!!deletingId}
        onOpenChange={(open) => !open && setDeletingId(null)}
        title="Delete Author"
        description="Are you sure you want to delete this author? This action cannot be undone."
        onConfirm={() => deletingId && deleteMutation.mutate({ id: deletingId })}
        variant="destructive"
      />

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Author" : "Add Author"}</DialogTitle>
          </DialogHeader>
          <AuthorForm
            authorId={editingId}
            onSuccess={closeForm}
            onCancel={closeForm}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
