export interface Fines {
    id_denda: string
    jumlah_denda: number
    tgl_pinjam: string
    tgl_hrs_kembali: string
    tgl_kembali: string | null
    id_peminjaman: string
    id_anggota: string
    created_at: string
    updated_at: string
}


export type CreateFinesRequest = Omit<Fines, "id_denda" | "created_at" | "updated_at">