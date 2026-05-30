export type ApiResponse<T> = {
    error: boolean,
    msg: string,
    data?: T
}

