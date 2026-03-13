"use client"

import { useState } from "react"
import { Employee } from "@/types/employee"
import {
  X, Mail, Phone, MapPin, Building2, Calendar,
  CreditCard, Shield, User, Briefcase,
  Banknote, AlertCircle, Copy, CheckCheck,
  FileText, ChevronDown, ChevronUp,
} from "lucide-react"

// ── Types ──────────────────────────────────────────────────────────────────────
interface EmployeeDocument {
  id: string
  name: string
  type: string
  fileUrl: string
  uploadedAt: string
}

type TabKey = "overview" | "personal" | "employment" | "banking" | "emergency" | "documents"

// ── Status config ──────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<string, { label: string; bg: string; color: string; dot: string }> = {
  active:     { label: "Active",     bg: "bg-emerald-50", color: "text-emerald-700", dot: "bg-emerald-500" },
  inactive:   { label: "Inactive",   bg: "bg-gray-100",   color: "text-gray-600",    dot: "bg-gray-400"    },
  "on-leave": { label: "On Leave",   bg: "bg-amber-50",   color: "text-amber-700",   dot: "bg-amber-500"   },
  terminated: { label: "Terminated", bg: "bg-red-50",     color: "text-red-700",     dot: "bg-red-500"     },
}

const DOC_TYPE_LABELS: Record<string, string> = {
  cnic_front: "CNIC – Front",
  cnic_back:  "CNIC – Back",
  cv:         "CV / Resume",
  photo:      "Profile Photo",
  degree:     "Degree / Certificate",
  contract:   "Employment Contract",
  other:      "Other",
}

const DOC_COLORS: Record<string, string> = {
  cnic_front: "bg-blue-50 text-blue-700 border-blue-100",
  cnic_back:  "bg-blue-50 text-blue-700 border-blue-100",
  cv:         "bg-purple-50 text-purple-700 border-purple-100",
  photo:      "bg-pink-50 text-pink-700 border-pink-100",
  degree:     "bg-amber-50 text-amber-700 border-amber-100",
  contract:   "bg-emerald-50 text-emerald-700 border-emerald-100",
  other:      "bg-gray-50 text-gray-600 border-gray-200",
}

// ── Helpers ────────────────────────────────────────────────────────────────────
function fmt(dateStr?: string | null) {
  if (!dateStr) return null
  return new Date(dateStr).toLocaleDateString("en-PK", {
    day: "numeric", month: "long", year: "numeric",
  })
}

function isImage(url: string) {
  return /\.(jpe?g|png|gif|webp|bmp|svg)(\?|$)/i.test(url)
}

function isPdf(url: string) {
  return /\.pdf(\?|$)/i.test(url)
}

// ── Copy hook ──────────────────────────────────────────────────────────────────
function useCopy() {
  const [copied, setCopied] = useState<string | null>(null)
  function copy(val: string, key: string) {
    navigator.clipboard.writeText(val).catch(() => {})
    setCopied(key)
    setTimeout(() => setCopied(null), 1800)
  }
  return { copied, copy }
}

// ── Sub-components ─────────────────────────────────────────────────────────────
function InfoRow({
  icon: Icon, label, value, copyKey, copied, onCopy,
}: {
  icon: React.ElementType
  label: string
  value?: string | number | null
  copyKey?: string
  copied?: string | null
  onCopy?: (val: string, key: string) => void
}) {
  if (value === null || value === undefined || value === "") return null
  const str = String(value)

  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0 group">
      <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
        <Icon className="w-3.5 h-3.5 text-gray-500" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-medium text-gray-800 mt-0.5 break-all leading-snug">{str}</p>
      </div>
      {onCopy && copyKey && (
        <button
          onClick={() => onCopy(str, copyKey)}
          className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center shrink-0"
          title="Copy"
        >
          {copied === copyKey
            ? <CheckCheck className="w-3.5 h-3.5 text-emerald-500" />
            : <Copy className="w-3.5 h-3.5 text-gray-400" />
          }
        </button>
      )}
    </div>
  )
}

function SectionCard({ title, icon: Icon, children }: {
  title: string; icon: React.ElementType; children: React.ReactNode
}) {
  return (
    <div className="border border-gray-100 rounded-2xl overflow-hidden">
      <div className="flex items-center gap-2.5 px-4 py-3 bg-gray-50 border-b border-gray-100">
        <div className="w-6 h-6 rounded-lg bg-white border border-gray-200 flex items-center justify-center">
          <Icon className="w-3.5 h-3.5 text-gray-500" />
        </div>
        <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">{title}</p>
      </div>
      <div className="px-4 py-1 bg-white">{children}</div>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-800/50 rounded-xl px-4 py-3">
      <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">{label}</p>
      <p className="text-sm font-bold text-white mt-1 truncate">{value}</p>
    </div>
  )
}

function EmptySection({ icon: Icon, message, sub }: {
  icon: React.ElementType; message: string; sub?: string
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center">
        <Icon className="w-6 h-6 text-gray-300" />
      </div>
      <p className="text-sm font-medium text-gray-500">{message}</p>
      {sub && <p className="text-xs text-gray-400 max-w-xs">{sub}</p>}
    </div>
  )
}

function DocCard({ doc }: { doc: EmployeeDocument }) {
  const [expanded, setExpanded] = useState(false)
  const img = isImage(doc.fileUrl)
  const pdf = isPdf(doc.fileUrl)
  const canPreview = img || pdf

  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <div className="flex items-center gap-3 px-3 py-2.5 bg-white hover:bg-gray-50/60 transition-colors">
        <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
          <FileText className="w-4 h-4 text-gray-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-800 truncate">{doc.name}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${DOC_COLORS[doc.type] ?? DOC_COLORS.other}`}>
              {DOC_TYPE_LABELS[doc.type] ?? doc.type}
            </span>
            <span className="text-[10px] text-gray-400">
              {new Date(doc.uploadedAt).toLocaleDateString("en-PK", {
                day: "numeric", month: "short", year: "numeric",
              })}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {canPreview && (
            <button
              onClick={() => setExpanded(s => !s)}
              className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
              title="Preview"
            >
              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}
          <a
            href={doc.fileUrl}
            download={doc.name}
            target="_blank"
            rel="noopener noreferrer"
            className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors text-sm font-bold"
            title="Download"
          >
            ↓
          </a>
        </div>
      </div>
      {expanded && (
        <div className="border-t border-gray-100 p-3 bg-gray-50">
          {img && (
            <img src={doc.fileUrl} alt={doc.name} className="max-h-56 w-full object-contain rounded-lg" />
          )}
          {pdf && (
            <iframe src={doc.fileUrl} title={doc.name} className="w-full h-56 rounded-lg border border-gray-200" />
          )}
        </div>
      )}
    </div>
  )
}

// ── Main Modal ─────────────────────────────────────────────────────────────────
export default function EmployeeModal({
  employee,
  onClose,
}: {
  employee: Employee & {
    department?: { name: string }
    cnic?: string
    address?: string
    city?: string
    country?: string
    employmentType?: string
    joiningDate?: string
    bankName?: string
    bankAccount?: string
    emergencyContactName?: string
    emergencyContactPhone?: string
    documents?: EmployeeDocument[]
  }
  onClose: () => void
}) {
  const [activeTab, setActiveTab] = useState<TabKey>("overview")
  const { copied, copy } = useCopy()

  const status   = STATUS_CONFIG[employee.status] ?? STATUS_CONFIG["active"]
  const ini      = `${employee.firstName?.[0] ?? ""}${employee.lastName?.[0] ?? ""}`.toUpperCase()
  const joinDate = fmt(employee.joiningDate)
  const docs     = employee.documents ?? []

  const hasBanking   = !!(employee.bankName || employee.bankAccount)
  const hasEmergency = !!(employee.emergencyContactName || employee.emergencyContactPhone)

  const TABS: { key: TabKey; label: string; icon: React.ElementType; badge?: number }[] = [
    { key: "overview",   label: "Overview",   icon: User        },
    { key: "personal",   label: "Personal",   icon: Shield      },
    { key: "employment", label: "Employment", icon: Briefcase   },
    { key: "banking",    label: "Banking",    icon: Banknote    },
    { key: "emergency",  label: "Emergency",  icon: AlertCircle },
    ...(docs.length > 0
      ? [{ key: "documents" as TabKey, label: "Documents", icon: FileText, badge: docs.length }]
      : []
    ),
  ]

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-2xl w-full max-w-5xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden">

        {/* ── Dark header ─────────────────────────────────────────── */}
        <div className="bg-gray-950 px-6 pt-6 pb-0 shrink-0">

          {/* Top row: avatar + name + close */}
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-4">

              {/* Avatar with status dot */}
              <div className="relative shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center text-xl font-bold text-white tracking-wide">
                  {ini}
                </div>
                <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-gray-950 ${status.dot}`} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-white leading-tight tracking-tight">
                  {employee.firstName} {employee.lastName}
                </h2>
                <p className="text-gray-400 text-sm mt-0.5">
                  {employee.designation || "No designation"}
                  {employee.department?.name && (
                    <>
                      <span className="mx-1.5 text-gray-600">·</span>
                      <span className="text-gray-300">{employee.department.name}</span>
                    </>
                  )}
                </p>
                <div className="flex items-center gap-2 mt-2.5">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.color}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                    {status.label}
                  </span>
                  {employee.employmentType && (
                    <span className="text-xs text-gray-400 bg-gray-800 border border-gray-700 px-2.5 py-1 rounded-full">
                      {employee.employmentType}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-all shrink-0 mt-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-3 gap-2 mb-5">
            <StatCard label="Employee ID"    value={employee.employeeId} />
            <StatCard
              label="Monthly Salary"
              value={employee.salary ? `PKR ${Number(employee.salary).toLocaleString()}` : "—"}
            />
            <StatCard label="Joined" value={joinDate ?? "—"} />
          </div>

          {/* Tabs — flush at bottom of dark header */}
          <div className="flex gap-0 -mb-px overflow-x-auto">
            {TABS.map(tab => {
              const Icon   = tab.icon
              const active = activeTab === tab.key
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-all shrink-0 ${
                    active
                      ? "border-white text-white"
                      : "border-transparent text-gray-500 hover:text-gray-300 hover:border-gray-600"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                  {tab.badge !== undefined && (
                    <span className="bg-gray-700 text-gray-300 text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-0.5">
                      {tab.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Tab body ──────────────────────────────────────────────── */}
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4 bg-gray-50/30">

          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <>
              {/* Quick-contact action cards */}
              <div className="grid grid-cols-2 gap-3">
                {employee.email && (
                  <a
                    href={`mailto:${employee.email}`}
                    className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 hover:border-gray-300 hover:shadow-sm transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-blue-500" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Email</p>
                      <p className="text-sm text-gray-800 font-medium truncate group-hover:text-blue-600 transition-colors">
                        {employee.email}
                      </p>
                    </div>
                  </a>
                )}
                {employee.phone && (
                  <a
                    href={`tel:${employee.phone}`}
                    className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 hover:border-gray-300 hover:shadow-sm transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Phone</p>
                      <p className="text-sm text-gray-800 font-medium truncate group-hover:text-emerald-600 transition-colors">
                        {employee.phone}
                      </p>
                    </div>
                  </a>
                )}
              </div>

              {/* CNIC */}
              {employee.cnic && (
                <SectionCard title="National ID (CNIC)" icon={CreditCard}>
                  <InfoRow icon={CreditCard} label="CNIC Number" value={employee.cnic}
                    copyKey="cnic" copied={copied} onCopy={copy} />
                </SectionCard>
              )}

              {/* Address */}
              {(employee.address || employee.city || employee.country) && (
                <SectionCard title="Location" icon={MapPin}>
                  <InfoRow icon={MapPin}    label="Address" value={employee.address} />
                  <InfoRow icon={Building2} label="City"    value={employee.city}    />
                  <InfoRow icon={Building2} label="Country" value={employee.country} />
                </SectionCard>
              )}

              {/* Employment snapshot */}
              <SectionCard title="Employment" icon={Briefcase}>
                <InfoRow icon={Briefcase} label="Designation"     value={employee.designation}          />
                <InfoRow icon={Building2} label="Department"      value={employee.department?.name}     />
                <InfoRow icon={Briefcase} label="Type"            value={employee.employmentType}       />
                <InfoRow icon={Calendar}  label="Joining Date"    value={joinDate}                      />
                <InfoRow icon={Banknote}  label="Monthly Salary"
                  value={employee.salary ? `PKR ${Number(employee.salary).toLocaleString()}` : null}   />
              </SectionCard>

              {/* Banking teaser */}
              {hasBanking && (
                <SectionCard title="Banking" icon={Banknote}>
                  <InfoRow icon={Banknote}   label="Bank"    value={employee.bankName}    />
                  <InfoRow icon={CreditCard} label="Account" value={employee.bankAccount}
                    copyKey="bankAccount" copied={copied} onCopy={copy} />
                </SectionCard>
              )}

              {/* Emergency teaser */}
              {hasEmergency && (
                <SectionCard title="Emergency Contact" icon={AlertCircle}>
                  <InfoRow icon={User}  label="Name"  value={employee.emergencyContactName}  />
                  <InfoRow icon={Phone} label="Phone" value={employee.emergencyContactPhone}
                    copyKey="emergencyPhone" copied={copied} onCopy={copy} />
                </SectionCard>
              )}
            </>
          )}

          {/* PERSONAL */}
          {activeTab === "personal" && (
            <>
              <SectionCard title="Identity" icon={User}>
                <InfoRow icon={User}       label="Full Name" value={`${employee.firstName} ${employee.lastName}`} />
                <InfoRow icon={CreditCard} label="CNIC"      value={employee.cnic}
                  copyKey="cnic" copied={copied} onCopy={copy} />
                <InfoRow icon={Mail}       label="Email"     value={employee.email}
                  copyKey="email" copied={copied} onCopy={copy} />
                <InfoRow icon={Phone}      label="Phone"     value={employee.phone}
                  copyKey="phone" copied={copied} onCopy={copy} />
              </SectionCard>

              {(employee.address || employee.city || employee.country) && (
                <SectionCard title="Address" icon={MapPin}>
                  <InfoRow icon={MapPin}    label="Street Address" value={employee.address} />
                  <InfoRow icon={Building2} label="City"           value={employee.city}    />
                  <InfoRow icon={Building2} label="Country"        value={employee.country} />
                </SectionCard>
              )}
            </>
          )}

          {/* EMPLOYMENT */}
          {activeTab === "employment" && (
            <SectionCard title="Employment Details" icon={Briefcase}>
              <InfoRow icon={User}      label="Employee ID"     value={employee.employeeId}       />
              <InfoRow icon={Briefcase} label="Designation"     value={employee.designation}      />
              <InfoRow icon={Building2} label="Department"      value={employee.department?.name} />
              <InfoRow icon={Briefcase} label="Employment Type" value={employee.employmentType}   />
              <InfoRow icon={Calendar}  label="Joining Date"    value={joinDate}                  />
              <InfoRow icon={Banknote}  label="Monthly Salary"
                value={employee.salary ? `PKR ${Number(employee.salary).toLocaleString()}` : null} />
              <InfoRow icon={Shield}    label="Status"          value={status.label}              />
            </SectionCard>
          )}

          {/* BANKING */}
          {activeTab === "banking" && (
            hasBanking ? (
              <>
                <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-700">
                  <Shield className="w-4 h-4 shrink-0" />
                  Banking details are confidential — handle with care.
                </div>
                <SectionCard title="Bank Details" icon={Banknote}>
                  <InfoRow icon={Banknote}   label="Bank Name"      value={employee.bankName}    />
                  <InfoRow icon={CreditCard} label="Account / IBAN" value={employee.bankAccount}
                    copyKey="bankAccount" copied={copied} onCopy={copy} />
                </SectionCard>
              </>
            ) : (
              <EmptySection
                icon={Banknote}
                message="No banking details on record"
                sub="Banking information can be added from the employee's edit page."
              />
            )
          )}

          {/* EMERGENCY */}
          {activeTab === "emergency" && (
            hasEmergency ? (
              <>
                <div className="flex items-center gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-xs text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  Contact this person only in the event of an emergency involving the employee.
                </div>
                <SectionCard title="Emergency Contact" icon={AlertCircle}>
                  <InfoRow icon={User}  label="Contact Name"  value={employee.emergencyContactName}  />
                  <InfoRow icon={Phone} label="Contact Phone" value={employee.emergencyContactPhone}
                    copyKey="emergencyPhone" copied={copied} onCopy={copy} />
                </SectionCard>
              </>
            ) : (
              <EmptySection
                icon={AlertCircle}
                message="No emergency contact on record"
                sub="An emergency contact can be added from the employee's edit page."
              />
            )
          )}

          {/* DOCUMENTS */}
          {activeTab === "documents" && (
            docs.length > 0
              ? <div className="space-y-2">{docs.map(doc => <DocCard key={doc.id} doc={doc} />)}</div>
              : <EmptySection icon={FileText} message="No documents uploaded" sub="Documents can be uploaded from the employee's edit page." />
          )}
        </div>

        {/* ── Footer ────────────────────────────────────────────────── */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-white shrink-0">
          <p className="text-xs text-gray-400">
            ID: <span className="font-mono font-semibold text-gray-600">{employee.employeeId}</span>
          </p>
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-5 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium"
          >
            <X className="w-3.5 h-3.5" />
            Close
          </button>
        </div>
      </div>
    </div>
  )
}