"use client"

import { useQuery } from "@tanstack/react-query"
import { GetBookById } from "@/service/book/book.service"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Edit2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { use } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { StatusBadge } from "@/components/shared/status-badge"

export default function BookDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const { id } = use(params)

  const { data: book, isLoading } = useQuery({
    queryKey: ["book", id],
    queryFn: () => GetBookById(id),
  })

  return (
    <div className="space-y-6">
      <PageHeader title="Book Details">
        <Button variant="outline" onClick={() => router.push("/dashboard/books")}>
          <ArrowLeft className="mr-2 size-4" />
          Back
        </Button>
        <Button onClick={() => router.push(`/dashboard/books/${id}/edit`)}>
          <Edit2 className="mr-2 size-4" />
          Edit Book
        </Button>
      </PageHeader>

      <div className="bg-card border rounded-xl shadow-sm p-6 max-w-3xl">
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        ) : !book ? (
          <div className="text-center text-muted-foreground py-8">Book not found.</div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">{book.judul_buku}</h2>
                <p className="text-muted-foreground mt-1 text-sm font-medium">ISBN: {book.isbn}</p>
              </div>
              <StatusBadge status={book.kondisi_buku || "Good"} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Category</span>
                <p className="font-medium">{book.id_kategori_buku}</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Author</span>
                <p className="font-medium">{book.id_penulis_buku}</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Publisher</span>
                <p className="font-medium">{book.id_penerbit_buku}</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Publication Year</span>
                <p className="font-medium">{book.tahun_terbit}</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Stock</span>
                <p className="font-medium">{book.stok_buku}</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Rack Location</span>
                <p className="font-medium">{book.rak_buku}</p>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
                {book.deskripsi_buku}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
