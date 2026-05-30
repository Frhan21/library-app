"use client"

import { PageHeader } from "@/components/shared/page-header"
import { BookTable } from "@/components/tables/book-table"

export default function BooksPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Books"
        description="Manage library books inventory."
      />
      <div className="p-6 bg-card border rounded-xl shadow-sm">
        <BookTable />
      </div>
    </div>
  )
}
