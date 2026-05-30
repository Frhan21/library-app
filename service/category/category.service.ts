import { api } from "@/lib/axios"
import { ApiResponse } from "@/types/api"
import { BookCategory, CreateBookCategoryRequest, UpdateBookCategoryRequest } from "@/types/categories"

export const categoryService = {
  getAll: async (query: string = "") => {
    const url = query ? `/admin/buku/jenbuk?q=${query}` : "/admin/buku/jenbuk"
    const res = await api.get<ApiResponse<BookCategory[]>>(url)
    return res.data.data
  },

  getById: async (id: string) => {
    const res = await api.get<ApiResponse<BookCategory>>(`/admin/buku/jenbuk/${id}`)
    return res.data.data
  },

  create: async (payload: CreateBookCategoryRequest) => {
    const res = await api.post<ApiResponse<BookCategory>>("/admin/buku/jenbuk/create", payload)
    return res.data.data
  },

  update: async (payload: UpdateBookCategoryRequest & { id: string }) => {
    const res = await api.put<ApiResponse<BookCategory>>(`/admin/buku/jenbuk/update`, payload)
    return res.data.data
  },

  delete: async (payload: { id: string }) => {
    const res = await api.delete<ApiResponse<null>>(`/admin/buku/jenbuk/delete`, { data: payload })
    return res.data.data
  },
}
