"use client"

import { useCallback, useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { AlertCircle, BriefcaseBusiness, CircleDollarSign, Mail, Phone, UserRound } from "lucide-react"
import { Employee } from "@/types/employee"
import {
  DashboardPage,
  DashboardPageHeader,
  DashboardPanel,
  DashboardState,
} from "../../components/common/DashboardPrimitives"

export default function EmployeeDetail() {
  const { id } = useParams<{ id: string }>()
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  const loadEmployee = useCallback(async (signal: AbortSignal) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`/api/employees/${id}`, { signal })
      if (!response.ok) {
        throw new Error(`Failed to load employee (${response.status})`)
      }
      const data: Employee = await response.json()
      setEmployee(data)
    } catch (loadError) {
      if (loadError instanceof Error && loadError.name === "AbortError") return
      setError(loadError instanceof Error ? loadError.message : "Failed to load employee")
    } finally {
      if (!signal.aborted) setLoading(false)
    }
  }, [id])

  useEffect(() => {
    const controller = new AbortController()
    void loadEmployee(controller.signal)
    return () => controller.abort()
  }, [loadEmployee, reloadKey])

  return (
    <DashboardPage>
      <DashboardPageHeader
        eyebrow="Employees"
        title={employee ? `${employee.firstName} ${employee.lastName}` : "Employee details"}
        description="Review employee contact and employment information."
      />
      {loading ? (
        <DashboardPanel>
          <div className="space-y-5 p-5 sm:p-6" role="status" aria-label="Loading employee details">
            <div className="h-5 w-48 animate-pulse rounded bg-line motion-reduce:animate-none" />
            <div className="grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className="h-20 animate-pulse rounded-xl bg-canvas motion-reduce:animate-none" />
              ))}
            </div>
          </div>
        </DashboardPanel>
      ) : error ? (
        <DashboardPanel>
          <DashboardState
            icon={AlertCircle}
            title="Unable to load employee"
            description={error}
            variant="error"
            action={
              <button
                type="button"
                onClick={() => setReloadKey((key) => key + 1)}
                className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand/90"
              >
                Try again
              </button>
            }
          />
        </DashboardPanel>
      ) : employee ? (
        <DashboardPanel title="Employee information" description="Key profile and employment details.">
          <dl className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6">
            <Detail icon={UserRound} label="Employee ID" value={employee.employeeId} />
            <Detail icon={Mail} label="Email" value={employee.email} />
            <Detail icon={Phone} label="Phone" value={employee.phone} />
            <Detail icon={BriefcaseBusiness} label="Designation" value={employee.designation} />
            <Detail icon={CircleDollarSign} label="Salary" value={String(employee.salary)} />
            <Detail icon={UserRound} label="Status" value={employee.status} />
          </dl>
        </DashboardPanel>
      ) : null}
    </DashboardPage>
  )
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof UserRound
  label: string
  value?: string
}) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-line bg-surface p-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
        <Icon size={18} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-medium uppercase tracking-wide text-muted">{label}</dt>
        <dd className="mt-1 break-words text-sm font-semibold text-text">{value || "—"}</dd>
      </div>
    </div>
  )
}