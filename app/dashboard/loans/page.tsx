"use client"

import { PageHeader } from "@/components/shared/page-header"
import { LoanTable } from "@/components/tables/loan-table"

export default function LoansPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Loans"
        description="Manage book loans and returns."
      />
      <div className="p-6 bg-card border rounded-xl shadow-sm">
        <LoanTable />
      </div>
    </div>
  )
}
