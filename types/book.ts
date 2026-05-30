export interface Book {
    id_buku: string;
    isbn: string;
    id_kategori_buku: string;
    judul_buku: string;
    id_penulis_buku: string;
    id_penerbit_buku: string;
    tahun_terbit: string;
    stok_buku: number;
    rak_buku: string;
    deskripsi_buku: string;
    gambar_buku: string | null;
    kondisi_buku: string | null;
    created_at: Date;
    updated_at: Date;

}