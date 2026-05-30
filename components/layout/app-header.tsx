"use client"

import { useRouter } from "next/navigation"
import { Logout } from "@/service/auth/auth.service"
import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { LogOut, User } from "lucide-react"
import { getCookie } from "cookies-next"
import { useEffect, useState } from "react"

export function AppHeader() {
  const router = useRouter()
  const [username, setUsername] = useState<string>("Admin")

  useEffect(() => {
    const userCookie = getCookie("user")
    if (userCookie) {
      try {
        const parsed = JSON.parse(userCookie as string)
        if (parsed) setUsername(parsed)
      } catch (e) {
        setUsername(userCookie as string)
      }
    }
  }, [])

  const handleLogout = () => {
    Logout()
    router.push("/login")
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
      <SidebarTrigger className="-ml-1" />
      <div className="flex-1" />
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
            <User className="size-4" />
          </div>
          <span className="hidden sm:inline-block">{username}</span>
        </div>
        <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
          <LogOut className="size-4 text-muted-foreground" />
          <span className="sr-only">Logout</span>
        </Button>
      </div>
    </header>
  )
}
