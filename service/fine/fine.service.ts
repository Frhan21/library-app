import { api } from "@/lib/axios"
import { ApiResponse } from "@/types/api"
import { Fines, CreateFinesRequest } from "@/types/fines"

export const fineService = {
  getAll: async (query: string = "") => {
    const url = query ? `/admin/denda?q=${query}` : "/admin/denda"
    const res = await api.get<ApiResponse<Fines[]>>(url)
    return res.data.data
  },

  getById: async (id: string) => {
    const res = await api.get<ApiResponse<Fines>>(`/admin/denda/${id}`)
    return res.data.data
  },

  create: async (payload: CreateFinesRequest) => {
    const res = await api.post<ApiResponse<Fines>>("/admin/denda/create", payload)
    return res.data.data
  },

  delete: async (payload: { id: string }) => {
    const res = await api.delete<ApiResponse<Fines>>(`/admin/denda/delete`, { data: payload })
    return res.data.data
  },
}
