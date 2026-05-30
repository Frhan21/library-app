"use client"

import { PageHeader } from "@/components/shared/page-header"
import { CategoryTable } from "@/components/tables/category-table"

export default function CategoriesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Categories"
        description="Manage book categories."
      />
      <div className="p-6 bg-card border rounded-xl shadow-sm">
        <CategoryTable />
      </div>
    </div>
  )
}
