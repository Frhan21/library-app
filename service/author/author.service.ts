import { api } from "@/lib/axios"
import { ApiResponse } from "@/types/api"
import { Author, CreateAuthorRequest, UpdateAuthorRequest } from "@/types/author"

export const GetAuthor = async () => {
    try {
        const res = await api.get<ApiResponse<Author[]>>("/admin/buku/author")
        return res.data.data
    } catch (error) {
        const err = error as ApiResponse<any>
        throw new Error(err.msg)
    }
}

export const GetAuthorById = async (id: string) => {
    try {
        const res = await api.get<ApiResponse<Author>>(`/admin/buku/author/${id}`)
        return res.data.data
    } catch (error) {
        const err = error as ApiResponse<any>
        throw new Error(err.msg)
    }
}

export const CreateAuthor = async (payload: CreateAuthorRequest) => {
    try {
        const res = await api.post<ApiResponse<Author>>("/admin/buku/author/create", payload)
        return res.data.data
    } catch (error) {
        const err = error as ApiResponse<any>
        throw new Error(err.msg)
    }
}

export const UpdateAuthor = async (payload: UpdateAuthorRequest & { id: string }) => {
    try {
        const res = await api.put<ApiResponse<Author>>(`/admin/buku/author/update`, payload)
        return res.data.data
    } catch (error) {
        const err = error as ApiResponse<any>
        throw new Error(err.msg)
    }
}

export const DeleteAuthor = async (payload: { id: string }) => {
    try {
        const res = await api.delete<ApiResponse<Author>>(`/admin/buku/author/delete`, { data: payload })
        return res.data.data
    } catch (error) {
        const err = error as ApiResponse<any>
        throw new Error(err.msg)
    }
}