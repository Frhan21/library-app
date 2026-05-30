"use client"

import { PageHeader } from "@/components/shared/page-header"
import { BookForm } from "@/components/forms/book-form"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function CreateBookPage() {
  const router = useRouter()

  return (
    <div className="space-y-6">
      <PageHeader title="Add New Book">
        <Button variant="outline" onClick={() => router.push("/dashboard/books")}>
          <ArrowLeft className="mr-2 size-4" />
          Back to Books
        </Button>
      </PageHeader>
      <div className="max-w-2xl p-6 bg-card border rounded-xl shadow-sm">
        <BookForm />
      </div>
    </div>
  )
}
