export interface Loans {
    id: string
    id_anggota: string
    tgl_pinjam: string
    tgl_harus_kembali: string
    jaminan: string
    created_at: string
    updated_at: string
}


export interface LoansDetails {
    id: string
    anggota: {
        id_anggota: string
        nama: string
        no_telp: string
    }
    tgl_pinjam: string
    tgl_harus_kembali: string
    jaminan: string
    details: [
        {
            id_detailpinjam: string
            id_buku: string
            kondisi: string
        }
    ]

    created_at: string
    update_at: string
}


export type CreateLoanRequest = Omit<Loans, "id" | "created_at" | "updated_at">


export type UpdateLoanRequest = Partial<Omit<Loans, "id" | "created_at">>