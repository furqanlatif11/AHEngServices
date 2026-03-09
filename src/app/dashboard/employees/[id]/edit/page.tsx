"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"

interface Department {
  id: string
  name: string
}

const STEPS = [
  { id: 1, label: "Identity",   icon: "👤" },
  { id: 2, label: "Employment", icon: "💼" },
  { id: 3, label: "Banking",    icon: "🏦" },
  { id: 4, label: "Emergency",  icon: "🚨" },
]

const EMPLOYMENT_TYPES = ["Full-Time", "Part-Time", "Contract", "Internship", "Freelance"]
const STATUSES = ["active", "inactive", "on-leave", "terminated"]

type FormState = {
  employeeId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  cnic: string
  address: string
  city: string
  country: string
  designation: string
  departmentId: string
  employmentType: string
  joiningDate: string
  salary: string
  status: string
  bankName: string
  bankAccount: string
  emergencyContactName: string
  emergencyContactPhone: string
}

const empty: FormState = {
  employeeId: "", firstName: "", lastName: "", email: "", phone: "",
  cnic: "", address: "", city: "", country: "Pakistan",
  designation: "", departmentId: "", employmentType: "", joiningDate: "",
  salary: "", status: "active", bankName: "", bankAccount: "",
  emergencyContactName: "", emergencyContactPhone: "",
}

const inputCls =
  "w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"

const labelCls = "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5"

function Field({
  label, children, required, hint,
}: {
  label: string
  children: React.ReactNode
  required?: boolean
  hint?: string
}) {
  return (
    <div>
      <label className={labelCls}>
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  )
}

export default function EditEmployee() {
  const router = useRouter()
  const params = useParams()
  const id = params?.id as string

  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormState>(empty)
  const [departments, setDepartments] = useState<Department[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [saved, setSaved] = useState(false)

  // ── Load existing employee data ─────────────────────────────────────────
  useEffect(() => {
    if (!id) return
    Promise.all([
      fetch(`/api/employees/${id}`).then(r => r.json()),
      fetch("/api/departments").then(r => r.ok ? r.json() : []),
    ]).then(([employee, deps]) => {
      setDepartments(deps)

      // Format joiningDate to YYYY-MM-DD for <input type="date">
      const joiningDate = employee.joiningDate
        ? new Date(employee.joiningDate).toISOString().split("T")[0]
        : ""

      setForm({
        employeeId:            employee.employeeId            ?? "",
        firstName:             employee.firstName             ?? "",
        lastName:              employee.lastName              ?? "",
        email:                 employee.email                 ?? "",
        phone:                 employee.phone                 ?? "",
        cnic:                  employee.cnic                  ?? "",
        address:               employee.address               ?? "",
        city:                  employee.city                  ?? "",
        country:               employee.country               ?? "Pakistan",
        designation:           employee.designation           ?? "",
        departmentId:          employee.departmentId          ?? "",
        employmentType:        employee.employmentType        ?? "",
        joiningDate,
        salary:                employee.salary != null ? String(employee.salary) : "",
        status:                employee.status                ?? "active",
        bankName:              employee.bankName              ?? "",
        bankAccount:           employee.bankAccount           ?? "",
        emergencyContactName:  employee.emergencyContactName  ?? "",
        emergencyContactPhone: employee.emergencyContactPhone ?? "",
      })
    }).catch(console.error)
    .finally(() => setLoading(false))
  }, [id])

  const set = (name: keyof FormState, value: string) => {
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }))
  }

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    set(e.target.name as keyof FormState, e.target.value)

  // ── Validation ──────────────────────────────────────────────────────────
  function validateStep(s: number): boolean {
    const e: typeof errors = {}
    if (s === 1) {
      if (!form.firstName.trim()) e.firstName = "Required"
      if (!form.lastName.trim())  e.lastName  = "Required"
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        e.email = "Invalid email"
      if (form.cnic && !/^\d{5}-\d{7}-\d$/.test(form.cnic))
        e.cnic = "Format: 12345-1234567-1"
    }
    if (s === 2) {
      if (form.salary && isNaN(Number(form.salary)))
        e.salary = "Must be a number"
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => { if (validateStep(step)) setStep(s => s + 1) }
  const back = () => setStep(s => s - 1)

  // ── Submit (PATCH) ──────────────────────────────────────────────────────
  async function handleSubmit() {
    if (!validateStep(step)) return
    setSubmitting(true)
    try {
      const res = await fetch(`/api/employees/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          salary:       form.salary      ? Number(form.salary) : null,
          joiningDate:  form.joiningDate  ? new Date(form.joiningDate).toISOString() : null,
          departmentId: form.departmentId || null,
          email:        form.email        || null,
          cnic:         form.cnic         || null,
          phone:        form.phone        || null,
          address:      form.address      || null,
          city:         form.city         || null,
          bankName:     form.bankName     || null,
          bankAccount:  form.bankAccount  || null,
          emergencyContactName:  form.emergencyContactName  || null,
          emergencyContactPhone: form.emergencyContactPhone || null,
        }),
      })

      if (res.ok) {
        setSaved(true)
        setTimeout(() => router.push("/dashboard/employees"), 1200)
      } else {
        const data = await res.json()
        if (data?.error?.includes("email")) {
          setErrors({ email: "This email is already in use" }); setStep(1)
        } else if (data?.error?.includes("cnic")) {
          setErrors({ cnic: "This CNIC is already registered" }); setStep(1)
        }
      }
    } catch (e) {
      console.error(e)
    } finally {
      setSubmitting(false)
    }
  }

  // ── Loading skeleton ────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="h-6 w-24 bg-gray-200 rounded animate-pulse" />
          <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-1.5">
                <div className="h-3 w-20 bg-gray-100 rounded animate-pulse" />
                <div className="h-10 bg-gray-100 rounded-xl animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-full mx-auto">

        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="text-sm text-gray-400 hover:text-gray-700 transition-colors flex items-center gap-1.5 mb-4"
          >
            ← Back
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Edit Employee</h1>
              <p className="text-sm text-gray-500 mt-1">
                {form.firstName} {form.lastName}
                <span className="ml-2 text-gray-400 font-mono text-xs">{form.employeeId}</span>
              </p>
            </div>
            {/* Status badge */}
            <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
              form.status === "active"     ? "bg-emerald-50 text-emerald-700" :
              form.status === "on-leave"   ? "bg-amber-50 text-amber-700"    :
              form.status === "terminated" ? "bg-red-50 text-red-700"        :
                                             "bg-gray-100 text-gray-500"
            }`}>
              {form.status}
            </span>
          </div>
        </div>

        {/* Step indicators */}
        <div className="flex items-center gap-0 mb-8">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center flex-1 last:flex-none">
              <button
                onClick={() => { if (s.id < step) setStep(s.id) }}
                className={`flex items-center gap-2 ${s.id < step ? "cursor-pointer" : "cursor-default"}`}
              >
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${
                  s.id === step  ? "border-gray-900 bg-gray-900 text-white" :
                  s.id < step   ? "border-emerald-500 bg-emerald-500 text-white" :
                                   "border-gray-200 bg-white text-gray-400"
                }`}>
                  {s.id < step ? "✓" : s.icon}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${
                  s.id === step ? "text-gray-900" : s.id < step ? "text-emerald-600" : "text-gray-400"
                }`}>
                  {s.label}
                </span>
              </button>
              {i < STEPS.length - 1 && (
                <div className="flex-1 h-px mx-3 bg-gray-200 relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-emerald-500 transition-all duration-500"
                    style={{ width: s.id < step ? "100%" : "0%" }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Form card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

          {/* Step title */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-3">
            <span className="text-2xl">{STEPS[step - 1].icon}</span>
            <div>
              <h2 className="font-semibold text-gray-900">{STEPS[step - 1].label}</h2>
              <p className="text-xs text-gray-400 mt-0.5">Step {step} of {STEPS.length}</p>
            </div>
          </div>

          <div className="p-6 space-y-5">

            {/* ── STEP 1: Identity ───────────────────────────────────── */}
            {step === 1 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Employee ID" hint="Cannot be changed after creation">
                    <input name="employeeId" value={form.employeeId} disabled
                      className={`${inputCls} bg-gray-50 text-gray-400 cursor-not-allowed`} />
                  </Field>

                  <Field label="Status">
                    <select name="status" value={form.status} onChange={handle} className={inputCls}>
                      {STATUSES.map(s => (
                        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1).replace("-", " ")}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="First Name" required>
                    <input name="firstName" value={form.firstName} onChange={handle}
                      className={`${inputCls} ${errors.firstName ? "border-red-400 ring-1 ring-red-400" : ""}`} />
                    {errors.firstName && <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>}
                  </Field>

                  <Field label="Last Name" required>
                    <input name="lastName" value={form.lastName} onChange={handle}
                      className={`${inputCls} ${errors.lastName ? "border-red-400 ring-1 ring-red-400" : ""}`} />
                    {errors.lastName && <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>}
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Email">
                    <input name="email" type="email" value={form.email} onChange={handle}
                      className={`${inputCls} ${errors.email ? "border-red-400 ring-1 ring-red-400" : ""}`} />
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                  </Field>

                  <Field label="Phone">
                    <input name="phone" value={form.phone} onChange={handle} className={inputCls} />
                  </Field>
                </div>

                <Field label="CNIC" hint="Format: 12345-1234567-1">
                  <input name="cnic" value={form.cnic} onChange={handle}
                    className={`${inputCls} ${errors.cnic ? "border-red-400 ring-1 ring-red-400" : ""}`} />
                  {errors.cnic && <p className="mt-1 text-xs text-red-500">{errors.cnic}</p>}
                </Field>

                <Field label="Address">
                  <textarea name="address" value={form.address} onChange={handle} rows={2}
                    className={`${inputCls} resize-none`} />
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="City">
                    <input name="city" value={form.city} onChange={handle} className={inputCls} />
                  </Field>
                  <Field label="Country">
                    <input name="country" value={form.country} onChange={handle} className={inputCls} />
                  </Field>
                </div>
              </>
            )}

            {/* ── STEP 2: Employment ─────────────────────────────────── */}
            {step === 2 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Designation">
                    <input name="designation" value={form.designation} onChange={handle} className={inputCls} />
                  </Field>

                  <Field label="Department">
                    <select name="departmentId" value={form.departmentId} onChange={handle} className={inputCls}>
                      <option value="">— No Department —</option>
                      {departments.map(d => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Employment Type">
                    <select name="employmentType" value={form.employmentType} onChange={handle} className={inputCls}>
                      <option value="">— Select Type —</option>
                      {EMPLOYMENT_TYPES.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Joining Date">
                    <input name="joiningDate" type="date" value={form.joiningDate} onChange={handle}
                      className={inputCls} />
                  </Field>
                </div>

                <Field label="Monthly Salary (PKR)">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-medium">PKR</span>
                    <input name="salary" type="number" min="0" value={form.salary} onChange={handle}
                      className={`${inputCls} pl-14 ${errors.salary ? "border-red-400 ring-1 ring-red-400" : ""}`} />
                  </div>
                  {errors.salary && <p className="mt-1 text-xs text-red-500">{errors.salary}</p>}
                </Field>

                {/* Live preview */}
                <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Preview</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold">
                      {form.firstName?.[0] || "?"}{form.lastName?.[0] || ""}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{form.firstName} {form.lastName}</p>
                      <p className="text-xs text-gray-500">
                        {form.designation || "—"} · {form.employmentType || "—"}
                        {form.salary ? ` · PKR ${Number(form.salary).toLocaleString()}/mo` : ""}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ── STEP 3: Banking ────────────────────────────────────── */}
            {step === 3 && (
              <>
                <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-700">
                  🔒 Banking details are sensitive — only share with authorized payroll staff.
                </div>

                <Field label="Bank Name">
                  <input name="bankName" value={form.bankName} onChange={handle}
                    placeholder="HBL / MCB / UBL / Meezan..." className={inputCls} />
                </Field>

                <Field label="Bank Account Number">
                  <input name="bankAccount" value={form.bankAccount} onChange={handle}
                    placeholder="PK36SCBL0000001123456702" className={inputCls} />
                </Field>
              </>
            )}

            {/* ── STEP 4: Emergency Contact ──────────────────────────── */}
            {step === 4 && (
              <>
                <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-xs text-blue-700">
                  This contact will be reached in case of an emergency involving the employee.
                </div>

                <Field label="Contact Name">
                  <input name="emergencyContactName" value={form.emergencyContactName} onChange={handle}
                    placeholder="e.g. Ali Khan (Brother)" className={inputCls} />
                </Field>

                <Field label="Contact Phone">
                  <input name="emergencyContactPhone" value={form.emergencyContactPhone} onChange={handle}
                    placeholder="+92 300 9876543" className={inputCls} />
                </Field>

                {/* Summary */}
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                  <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Review Changes</p>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {[
                      { label: "Employee ID",  value: form.employeeId },
                      { label: "Name",         value: `${form.firstName} ${form.lastName}` },
                      { label: "Email",        value: form.email        || "—" },
                      { label: "Designation",  value: form.designation  || "—" },
                      { label: "Type",         value: form.employmentType || "—" },
                      { label: "Joining Date", value: form.joiningDate  || "—" },
                      { label: "Salary",       value: form.salary ? `PKR ${Number(form.salary).toLocaleString()}` : "—" },
                      { label: "Bank",         value: form.bankName     || "—" },
                      { label: "Status",       value: form.status },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex px-4 py-2 gap-4">
                        <span className="text-xs text-gray-400 w-28 shrink-0">{label}</span>
                        <span className="text-xs font-medium text-gray-800">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
            {step > 1 ? (
              <button onClick={back}
                className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium">
                ← Back
              </button>
            ) : (
              <button onClick={() => router.back()}
                className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-400 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
            )}

            {step < STEPS.length ? (
              <button onClick={next}
                className="px-6 py-2.5 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-700 transition-colors">
                Continue →
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={submitting || saved}
                className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2 ${
                  saved ? "bg-emerald-600 text-white" : "bg-gray-900 text-white hover:bg-gray-700"
                }`}>
                {saved ? (
                  "✓ Saved!"
                ) : submitting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Saving...
                  </>
                ) : "Save Changes"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}