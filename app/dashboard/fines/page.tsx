"use client"

import { PageHeader } from "@/components/shared/page-header"
import { FineTable } from "@/components/tables/fine-table"

export default function FinesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Fines"
        description="Manage library fines and member penalties."
      />
      <div className="p-6 bg-card border rounded-xl shadow-sm">
        <FineTable />
      </div>
    </div>
  )
}
