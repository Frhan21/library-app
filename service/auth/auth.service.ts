import { api } from "@/lib/axios"
import { ApiResponse } from "@/types/api"
import { LoginRequest, LoginResponse } from "@/types/auth"
import { setCookie, deleteCookie } from "cookies-next"

export const Login = async (payload: LoginRequest) => {
    try {
        const res = await api.post<ApiResponse<LoginResponse>>("/login", payload)
        const data = res.data.data
        setCookie("access_token", data?.token, {
            maxAge: 60 * 60 * 24 * 7,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        })
        setCookie("refresh_token", data?.refresh_token, {
            maxAge: 60 * 60 * 24 * 7,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        })
        setCookie("user", JSON.stringify(data?.username), {
            maxAge: 60 * 60 * 24 * 7,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        })
        return res.data.msg
    } catch (error: any) {
        throw new Error(error.response?.data?.msg || "Login failed")
    }
}

export const Logout = () => {
    deleteCookie("access_token")
    deleteCookie("refresh_token")
    deleteCookie("user")
}