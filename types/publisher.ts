export interface Publisher {
    id: string
    penerbit_buku: string
    alamat_penerbit: string
    telp_penerbit: string | null
    email_penerbit: string
    deskripsi: string | null
    updated_at: Date
}


export type CreatePublisherRequest = Omit<Publisher, "id" | "updated_at">

export type UpdatePublisherRequest = Partial<Omit<Publisher, "id">>