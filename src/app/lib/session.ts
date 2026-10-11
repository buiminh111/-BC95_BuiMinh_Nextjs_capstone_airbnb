// LƯU Ý: để dùng localStorage trong nextjs
// => use client
"use client"

import { ApiSignInResponse } from "./api"

export const setSession = (session: ApiSignInResponse) => {
    localStorage.setItem("user", JSON.stringify(session))
    // PHẢI LƯU vào cookie để handle protected route
    document.cookie = `token=${session.content.token}; path=/; max-age=3600`
}

// handle clear session => logout
export const clearSession = (): void => {
    localStorage.removeItem("user")
    document.cookie = "token=; path=/; max-age=0"
}

export const getSession = (): ApiSignInResponse | null => {
    const session = localStorage.getItem("user")
    if (!session) return null
    return JSON.parse(session)
}