import { api } from "@/lib/axios"
import { ApiResponse } from "@/types/api"
import { Loans, LoansDetails, CreateLoanRequest, UpdateLoanRequest } from "@/types/loans"

export const loanService = {
  getAll: async (query: string = "") => {
    const url = query ? `/admin/peminjaman?q=${query}` : "/admin/peminjaman"
    const res = await api.get<ApiResponse<Loans[]>>(url)
    return res.data.data
  },

  getById: async (id: string) => {
    const res = await api.get<ApiResponse<LoansDetails>>(`/admin/peminjaman/${id}`)
    return res.data.data
  },

  create: async (payload: CreateLoanRequest) => {
    const res = await api.post<ApiResponse<Loans>>("/admin/peminjaman/create", payload)
    return res.data.data
  },

  update: async (payload: UpdateLoanRequest & { id: string }) => {
    const res = await api.put<ApiResponse<Loans>>(`/admin/peminjaman/update`, payload)
    return res.data.data
  },

  delete: async (payload: { id: string }) => {
    const res = await api.delete<ApiResponse<Loans>>(`/admin/peminjaman/delete`, { data: payload })
    return res.data.data
  },
}
