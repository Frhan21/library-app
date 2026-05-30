"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { GetBook, DeleteBook } from "@/service/book/book.service"
import { DataTable, Column } from "@/components/shared/data-table"
import { Book } from "@/types/book"
import { Button } from "@/components/ui/button"
import { Edit2, Trash2, Eye } from "lucide-react"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { useRouter } from "next/navigation"

export function BookTable() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [search, setSearch] = useState("")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const { data: books = [], isLoading } = useQuery({
    queryKey: ["books"],
    queryFn: GetBook,
  })

  const filteredBooks = books.filter((book) =>
    book.judul_buku?.toLowerCase().includes(search.toLowerCase()) ||
    book.isbn?.toLowerCase().includes(search.toLowerCase())
  )

  const deleteMutation = useMutation({
    mutationFn: DeleteBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] })
      setDeletingId(null)
    },
  })

  const handleDelete = (id: string) => {
    setDeletingId(id)
  }

  const columns: Column<Book>[] = [
    { key: "isbn", title: "ISBN" },
    { key: "judul_buku", title: "Title" },
    { key: "tahun_terbit", title: "Year" },
    { key: "stok_buku", title: "Stock" },
    { key: "kondisi_buku", title: "Condition" },
    {
      key: "actions",
      title: "Actions",
      render: (item) => (
        <div className="flex items-center gap-2 justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push(`/dashboard/books/${item.id_buku}`)}
            title="View Details"
          >
            <Eye className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push(`/dashboard/books/${item.id_buku}/edit`)}
            title="Edit"
          >
            <Edit2 className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => handleDelete(item.id_buku)}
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
        <Button onClick={() => router.push("/dashboard/books/create")}>Add Book</Button>
      </div>

      <DataTable
        columns={columns}
        data={filteredBooks}
        isLoading={isLoading}
        onSearch={setSearch}
        searchPlaceholder="Search by title or ISBN..."
      />

      <ConfirmDialog
        open={!!deletingId}
        onOpenChange={(open) => !open && setDeletingId(null)}
        title="Delete Book"
        description="Are you sure you want to delete this book? This action cannot be undone."
        onConfirm={() => deletingId && deleteMutation.mutate({ id: deletingId })}
        variant="destructive"
      />
    </div>
  )
}
