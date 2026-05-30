"use client"

import { PageHeader } from "@/components/shared/page-header"
import {
  BookOpen,
  Library,
  Users,
  Building2,
  BookUser,
  Banknote,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts"

const statCards = [
  { title: "Total Books", value: "1,248", icon: BookOpen, color: "text-blue-500", bg: "bg-blue-500/10" },
  { title: "Total Categories", value: "24", icon: Library, color: "text-indigo-500", bg: "bg-indigo-500/10" },
  { title: "Total Authors", value: "156", icon: Users, color: "text-violet-500", bg: "bg-violet-500/10" },
  { title: "Total Publishers", value: "48", icon: Building2, color: "text-orange-500", bg: "bg-orange-500/10" },
  { title: "Total Loans", value: "312", icon: BookUser, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { title: "Total Fines", value: "Rp 1.250.000", icon: Banknote, color: "text-rose-500", bg: "bg-rose-500/10" },
]

const dummyChartData = [
  { name: "Jan", loans: 65, fines: 12 },
  { name: "Feb", loans: 59, fines: 15 },
  { name: "Mar", loans: 80, fines: 8 },
  { name: "Apr", loans: 81, fines: 25 },
  { name: "May", loans: 56, fines: 10 },
  { name: "Jun", loans: 55, fines: 5 },
  { name: "Jul", loans: 40, fines: 20 },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Overview of your library management system."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((stat, i) => (
          <div
            key={i}
            className="flex items-center p-4 bg-card border rounded-xl shadow-sm"
          >
            <div className={`p-3 rounded-lg ${stat.bg}`}>
              <stat.icon className={`size-6 ${stat.color}`} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </p>
              <h3 className="text-2xl font-bold tracking-tight">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="p-4 bg-card border rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Loan Statistics</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dummyChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <RechartsTooltip cursor={{ fill: 'var(--muted)' }} contentStyle={{ borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--card)' }} />
                <Bar dataKey="loans" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-4 bg-card border rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Fines Overview</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dummyChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <RechartsTooltip cursor={{ fill: 'var(--muted)' }} contentStyle={{ borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--card)' }} />
                <Bar dataKey="fines" fill="var(--destructive)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}