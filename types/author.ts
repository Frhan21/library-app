export interface Author {
    id: string
    penulis_buku: string
    alamat: string
    email_penulis: string
    deskripsi: string
    updated_at: Date
}


export type CreateAuthorRequest = Omit<Author, "id" | "updated_at">

export type UpdateAuthorRequest = Partial<CreateAuthorRequest>