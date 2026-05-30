import { api } from "@/lib/axios"
import { ApiResponse } from "@/types/api"
import { Book } from "@/types/book"

export const GetBook = async () => {
    try {
        const res = await api.get<ApiResponse<Book[]>>("/buku")
        return res.data.data
    } catch (error) {
        const err = error as ApiResponse<any>
        throw new Error(err.msg)
    }
}

export const GetBookById = async (id: string) => {
    try {
        const res = await api.get<ApiResponse<Book>>(`/buku/${id}`)
        return res.data.data
    } catch (error) {
        const err = error as ApiResponse<any>
        throw new Error(err.msg)
    }
}
export const CreateBook = async (payload: Partial<Book>) => {
    try {
        const res = await api.post<ApiResponse<Book>>("/admin/buku/create", payload)
        return res.data.data
    } catch (error: any) {
        throw new Error(error.response?.data?.msg || "Failed to create book")
    }
}

export const UpdateBook = async (payload: Partial<Book> & { id: string }) => {
    try {
        const res = await api.put<ApiResponse<Book>>(`/admin/buku/update`, payload)
        return res.data.data
    } catch (error: any) {
        throw new Error(error.response?.data?.msg || "Failed to update book")
    }
}

export const DeleteBook = async (payload: { id: string }) => {
    try {
        const res = await api.delete<ApiResponse<Book>>(`/admin/buku/delete`, { data: payload })
        return res.data.data
    } catch (error: any) {
        throw new Error(error.response?.data?.msg || "Failed to delete book")
    }
}
