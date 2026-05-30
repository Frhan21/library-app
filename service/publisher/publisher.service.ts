import { api } from "@/lib/axios"
import { ApiResponse } from "@/types/api"
import { Publisher, CreatePublisherRequest, UpdatePublisherRequest } from "@/types/publisher"

export const publisherService = {
  getAll: async (query: string = "") => {
    const url = query ? `/admin/buku/penbuk?q=${query}` : "/admin/buku/penbuk"
    const res = await api.get<ApiResponse<Publisher[]>>(url)
    return res.data.data
  },

  getById: async (id: string) => {
    const res = await api.get<ApiResponse<Publisher>>(`/admin/buku/penbuk/${id}`)
    return res.data.data
  },

  create: async (payload: CreatePublisherRequest) => {
    const res = await api.post<ApiResponse<Publisher>>("/admin/buku/penbuk/create", payload)
    return res.data.data
  },

  update: async (payload: UpdatePublisherRequest & { id: string }) => {
    const res = await api.put<ApiResponse<Publisher>>(`/admin/buku/penbuk/update`, payload)
    return res.data.data
  },

  delete: async (payload: { id: string }) => {
    const res = await api.delete<ApiResponse<Publisher>>(`/admin/buku/penbuk/delete`, { data: payload })
    return res.data.data
  },
}
