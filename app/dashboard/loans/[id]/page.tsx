"use client"

import { useQuery } from "@tanstack/react-query"
import { loanService } from "@/service/loan/loan.service"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { use } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { StatusBadge } from "@/components/shared/status-badge"

export default function LoanDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const { id } = use(params)

  const { data: loan, isLoading } = useQuery({
    queryKey: ["loan", id],
    queryFn: () => loanService.getById(id),
  })

  return (
    <div className="space-y-6">
      <PageHeader title="Loan Details">
        <Button variant="outline" onClick={() => router.push("/dashboard/loans")}>
          <ArrowLeft className="mr-2 size-4" />
          Back
        </Button>
      </PageHeader>

      <div className="bg-card border rounded-xl shadow-sm p-6 max-w-3xl">
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        ) : !loan ? (
          <div className="text-center text-muted-foreground py-8">Loan not found.</div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight">Member: {loan.anggota?.nama}</h2>
                <p className="text-muted-foreground mt-1 text-sm font-medium">ID: {loan.anggota?.id_anggota}</p>
                <p className="text-muted-foreground mt-1 text-sm font-medium">Phone: {loan.anggota?.no_telp}</p>
              </div>
              <StatusBadge status={new Date() > new Date(loan.tgl_harus_kembali) ? "Late" : "Borrowed"} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t pt-4">
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Borrow Date</span>
                <p className="font-medium">{loan.tgl_pinjam}</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Return Date</span>
                <p className="font-medium">{loan.tgl_harus_kembali}</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Guarantee</span>
                <p className="font-medium">{loan.jaminan}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <h3 className="font-semibold mb-4">Books Borrowed</h3>
              {loan.details && loan.details.length > 0 ? (
                <div className="space-y-3">
                  {loan.details.map((detail, index) => (
                    <div key={detail.id_detailpinjam || index} className="p-3 bg-muted/50 rounded-lg flex items-center justify-between">
                      <div>
                        <p className="font-medium">Book ID: {detail.id_buku}</p>
                        <p className="text-sm text-muted-foreground">Condition: {detail.kondisi}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No books details available.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
