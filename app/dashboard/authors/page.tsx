"use client"

import { PageHeader } from "@/components/shared/page-header"
import { AuthorTable } from "@/components/tables/author-table"

export default function AuthorsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Authors"
        description="Manage book authors in the library."
      />
      <div className="p-6 bg-card border rounded-xl shadow-sm">
        <AuthorTable />
      </div>
    </div>
  )
}
