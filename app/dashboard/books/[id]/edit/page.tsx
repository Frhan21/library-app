"use client"

import { PageHeader } from "@/components/shared/page-header"
import { BookForm } from "@/components/forms/book-form"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { use } from "react"

export default function EditBookPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const { id } = use(params)

  return (
    <div className="space-y-6">
      <PageHeader title="Edit Book">
        <Button variant="outline" onClick={() => router.push("/dashboard/books")}>
          <ArrowLeft className="mr-2 size-4" />
          Back to Books
        </Button>
      </PageHeader>
      <div className="max-w-2xl p-6 bg-card border rounded-xl shadow-sm">
        <BookForm bookId={id} />
      </div>
    </div>
  )
}
