export interface BookCategory {
    id: string
    jenis_buku: string
    deskripsi: string
    updated_at: Date
}


export type CreateBookCategoryRequest = Omit<BookCategory, "id" | "updated_at">

export type UpdateBookCategoryRequest = Partial<CreateBookCategoryRequest>