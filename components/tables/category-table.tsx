"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { categoryService } from "@/service/category/category.service"
import { DataTable, Column } from "@/components/shared/data-table"
import { BookCategory } from "@/types/categories"
import { Button } from "@/components/ui/button"
import { Edit2, Trash2 } from "lucide-react"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { CategoryForm } from "@/components/forms/category-form"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function CategoryTable() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState("")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ["categories", search],
    queryFn: () => categoryService.getAll(search),
  })

  const deleteMutation = useMutation({
    mutationFn: categoryService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] })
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
    setTimeout(() => setEditingId(null), 200) // Clear after animation
  }

  const columns: Column<BookCategory>[] = [
    { key: "jenis_buku", title: "Category Type" },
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
        <Button onClick={() => setIsFormOpen(true)}>Add Category</Button>
      </div>

      <DataTable
        columns={columns}
        data={categories}
        isLoading={isLoading}
        onSearch={setSearch}
        searchPlaceholder="Search categories..."
      />

      <ConfirmDialog
        open={!!deletingId}
        onOpenChange={(open) => !open && setDeletingId(null)}
        title="Delete Category"
        description="Are you sure you want to delete this category? This action cannot be undone."
        onConfirm={() => deletingId && deleteMutation.mutate({ id: deletingId })}
        variant="destructive"
      />

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Category" : "Add Category"}</DialogTitle>
          </DialogHeader>
          <CategoryForm
            categoryId={editingId}
            onSuccess={closeForm}
            onCancel={closeForm}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
