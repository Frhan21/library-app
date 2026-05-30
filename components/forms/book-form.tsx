"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { GetBookById, CreateBook, UpdateBook } from "@/service/book/book.service"
import { categoryService } from "@/service/category/category.service"
import { GetAuthor } from "@/service/author/author.service"
import { publisherService } from "@/service/publisher/publisher.service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FieldLabel, FieldError } from "@/components/ui/field"
import { useEffect } from "react"
import { useRouter } from "next/navigation"

const bookSchema = z.object({
  isbn: z.string().min(1, "ISBN is required"),
  id_kategori_buku: z.string().min(1, "Category is required"),
  judul_buku: z.string().min(1, "Title is required"),
  id_penulis_buku: z.string().min(1, "Author is required"),
  id_penerbit_buku: z.string().min(1, "Publisher is required"),
  tahun_terbit: z.string().min(4, "Invalid year").max(4, "Invalid year"),
  stok_buku: z.number().min(0, "Stock cannot be negative"),
  rak_buku: z.string().min(1, "Rack is required"),
  deskripsi_buku: z.string().min(1, "Description is required"),
  gambar_buku: z.string().optional(),
  kondisi_buku: z.string().optional(),
})

type BookFormValues = z.infer<typeof bookSchema>

interface BookFormProps {
  bookId?: string | null
}

export function BookForm({ bookId }: BookFormProps) {
  const router = useRouter()
  const queryClient = useQueryClient()
  const isEditing = !!bookId

  const { data: initialData, isLoading: isFetchingBook } = useQuery({
    queryKey: ["book", bookId],
    queryFn: () => GetBookById(bookId!),
    enabled: isEditing,
  })

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: () => categoryService.getAll(),
  })

  const { data: authors = [] } = useQuery({
    queryKey: ["authors"],
    queryFn: GetAuthor,
  })

  const { data: publishers = [] } = useQuery({
    queryKey: ["publishers"],
    queryFn: () => publisherService.getAll(),
  })

  const form = useForm<BookFormValues>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      isbn: "",
      id_kategori_buku: "",
      judul_buku: "",
      id_penulis_buku: "",
      id_penerbit_buku: "",
      tahun_terbit: new Date().getFullYear().toString(),
      stok_buku: 0,
      rak_buku: "",
      deskripsi_buku: "",
      gambar_buku: "",
      kondisi_buku: "Good",
    },
  })

  useEffect(() => {
    if (initialData) {
      form.reset({
        isbn: initialData.isbn,
        id_kategori_buku: initialData.id_kategori_buku,
        judul_buku: initialData.judul_buku,
        id_penulis_buku: initialData.id_penulis_buku,
        id_penerbit_buku: initialData.id_penerbit_buku,
        tahun_terbit: initialData.tahun_terbit,
        stok_buku: initialData.stok_buku,
        rak_buku: initialData.rak_buku,
        deskripsi_buku: initialData.deskripsi_buku,
        gambar_buku: initialData.gambar_buku || "",
        kondisi_buku: initialData.kondisi_buku || "Good",
      })
    }
  }, [initialData, form])

  const createMutation = useMutation({
    mutationFn: CreateBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] })
      router.push("/dashboard/books")
    },
  })

  const updateMutation = useMutation({
    mutationFn: (data: any) => UpdateBook({ id: bookId!, ...data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] })
      queryClient.invalidateQueries({ queryKey: ["book", bookId] })
      router.push("/dashboard/books")
    },
  })

  const isPending = createMutation.isPending || updateMutation.isPending

  const onSubmit = (data: BookFormValues) => {
    if (isEditing) {
      updateMutation.mutate(data)
    } else {
      createMutation.mutate(data)
    }
  }

  if (isEditing && isFetchingBook) {
    return <div className="p-4 text-center">Loading...</div>
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <FieldLabel>Title</FieldLabel>
          <Input
            {...form.register("judul_buku")}
            placeholder="Book Title"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.judul_buku]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>ISBN</FieldLabel>
          <Input
            {...form.register("isbn")}
            placeholder="ISBN Number"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.isbn]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Category</FieldLabel>
          <select
            {...form.register("id_kategori_buku")}
            disabled={isPending}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 mt-1"
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.jenis_buku}</option>
            ))}
          </select>
          <FieldError errors={[form.formState.errors.id_kategori_buku]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Author</FieldLabel>
          <select
            {...form.register("id_penulis_buku")}
            disabled={isPending}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 mt-1"
          >
            <option value="">Select Author</option>
            {authors.map((a) => (
              <option key={a.id} value={a.id}>{a.penulis_buku}</option>
            ))}
          </select>
          <FieldError errors={[form.formState.errors.id_penulis_buku]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Publisher</FieldLabel>
          <select
            {...form.register("id_penerbit_buku")}
            disabled={isPending}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 mt-1"
          >
            <option value="">Select Publisher</option>
            {publishers.map((p) => (
              <option key={p.id} value={p.id}>{p.penerbit_buku}</option>
            ))}
          </select>
          <FieldError errors={[form.formState.errors.id_penerbit_buku]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Publication Year</FieldLabel>
          <Input
            {...form.register("tahun_terbit")}
            placeholder="YYYY"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.tahun_terbit]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Stock</FieldLabel>
          <Input
            type="number"
            {...form.register("stok_buku", { valueAsNumber: true })}
            placeholder="0"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.stok_buku]} className="mt-1" />
        </div>

        <div>
          <FieldLabel>Rack Location</FieldLabel>
          <Input
            {...form.register("rak_buku")}
            placeholder="e.g. A1"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.rak_buku]} className="mt-1" />
        </div>
        
        <div className="md:col-span-2">
          <FieldLabel>Condition</FieldLabel>
          <Input
            {...form.register("kondisi_buku")}
            placeholder="e.g. Good, Bad, Lost"
            disabled={isPending}
            className="mt-1"
          />
          <FieldError errors={[form.formState.errors.kondisi_buku]} className="mt-1" />
        </div>

        <div className="md:col-span-2">
          <FieldLabel>Description</FieldLabel>
          <textarea
            {...form.register("deskripsi_buku")}
            placeholder="Book description"
            disabled={isPending}
            className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 mt-1"
          />
          <FieldError errors={[form.formState.errors.deskripsi_buku]} className="mt-1" />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/dashboard/books")}
          disabled={isPending}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  )
}
