"use client"

import { PageHeader } from "@/components/shared/page-header"
import { PublisherTable } from "@/components/tables/publisher-table"

export default function PublishersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Publishers"
        description="Manage book publishers."
      />
      <div className="p-6 bg-card border rounded-xl shadow-sm">
        <PublisherTable />
      </div>
    </div>
  )
}
