"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useMutation } from "@tanstack/react-query"
import { Login } from "@/service/auth/auth.service"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel, FieldError } from "@/components/ui/field"

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
})

type LoginFormValues = z.infer<typeof loginSchema>

const Page = () => {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  })

  const { mutate, isPending } = useMutation({
    mutationFn: Login,
    onSuccess: () => {
      router.push("/dashboard")
    },
    onError: (err: Error) => {
      setError(err.message)
    },
  })

  const onSubmit = (data: LoginFormValues) => {
    setError(null)
    mutate(data)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-md space-y-8 rounded-xl bg-card p-8 shadow-lg border">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Welcome Back</h2>
          <p className="text-sm text-muted-foreground mt-2">Sign in to your account</p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Username
              </label>
              <Input
                {...form.register("username")}
                className="mt-2"
                placeholder="Enter your username"
                disabled={isPending}
              />
              {form.formState.errors.username && (
                <p className="text-sm font-medium text-destructive mt-1">
                  {form.formState.errors.username.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Password
              </label>
              <Input
                type="password"
                {...form.register("password")}
                className="mt-2"
                placeholder="Enter your password"
                disabled={isPending}
              />
              {form.formState.errors.password && (
                <p className="text-sm font-medium text-destructive mt-1">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>
          </div>

          {error && (
            <div className="p-3 text-sm rounded-md bg-destructive/15 text-destructive">
              {error}
            </div>
          )}

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </div>
    </div>
  )
}

export default Page