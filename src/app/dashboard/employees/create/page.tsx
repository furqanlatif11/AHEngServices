"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  UserPen,
  BriefcaseBusiness,
  Landmark,
  Siren,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────────
interface Department {
  id: string;
  name: string;
}

type FormState = {
  // Step 1 — Identity
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  cnic: string;
  address: string;
  city: string;
  country: string;
  // Step 2 — Employment
  designation: string;
  departmentId: string;
  employmentType: string;
  joiningDate: string;
  salary: string;
  status: string;
  // Step 3 — Banking
  bankName: string;
  bankAccount: string;
  // Step 4 — Emergency
  emergencyContactName: string;
  emergencyContactPhone: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

// ── Constants ──────────────────────────────────────────────────────────────────
const INITIAL_FORM: FormState = {
  employeeId: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  cnic: "",
  address: "",
  city: "",
  country: "Pakistan",
  designation: "",
  departmentId: "",
  employmentType: "",
  joiningDate: "",
  salary: "",
  status: "active",
  bankName: "",
  bankAccount: "",
  emergencyContactName: "",
  emergencyContactPhone: "",
};

const STEPS = [
  { id: 1, label: "Identity",   icon: UserPen         },
  { id: 2, label: "Employment", icon: BriefcaseBusiness },
  { id: 3, label: "Banking",    icon: Landmark        },
  { id: 4, label: "Emergency",  icon: Siren           },
] as const;

const EMPLOYMENT_TYPES = ["Full-Time", "Part-Time", "Contract", "Internship", "Freelance"] as const;
const STATUSES = ["active", "inactive", "on-leave", "terminated"] as const;

// Regex constants
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CNIC_RE  = /^\d{5}-\d{7}-\d$/;
const PHONE_RE = /^(\+92|0)[0-9]{10}$/;

// ── Validation ─────────────────────────────────────────────────────────────────
function validateStep(step: number, form: FormState): FieldErrors {
  const errors: FieldErrors = {};

  if (step === 1) {
    if (!form.employeeId.trim())
      errors.employeeId = "Employee ID is required";
    else if (form.employeeId.trim().length < 3)
      errors.employeeId = "Employee ID must be at least 3 characters";

    if (!form.firstName.trim())
      errors.firstName = "First name is required";
    else if (form.firstName.trim().length < 2)
      errors.firstName = "Must be at least 2 characters";

    if (!form.lastName.trim())
      errors.lastName = "Last name is required";
    else if (form.lastName.trim().length < 2)
      errors.lastName = "Must be at least 2 characters";

    if (form.email && !EMAIL_RE.test(form.email))
      errors.email = "Enter a valid email address";

    if (form.phone && !PHONE_RE.test(form.phone.replace(/\s/g, "")))
      errors.phone = "Format: +923001234567 or 03001234567";

    if (form.cnic && !CNIC_RE.test(form.cnic))
      errors.cnic = "Format: 12345-1234567-1";
  }

  if (step === 2) {
    if (form.salary && (isNaN(Number(form.salary)) || Number(form.salary) < 0))
      errors.salary = "Enter a valid positive number";
  }

  return errors;
}

// ── API duplicate pre-check (before final submit) ──────────────────────────────
async function checkDuplicates(
  form: FormState,
): Promise<FieldErrors> {
  const checks: Array<{ field: keyof FormState; value: string; endpoint: string }> = [];

  if (form.employeeId.trim())
    checks.push({ field: "employeeId", value: form.employeeId.trim(), endpoint: `/api/employees/check?field=employeeId&value=${encodeURIComponent(form.employeeId.trim())}` });
  if (form.email.trim())
    checks.push({ field: "email", value: form.email.trim(), endpoint: `/api/employees/check?field=email&value=${encodeURIComponent(form.email.trim())}` });
  if (form.cnic.trim())
    checks.push({ field: "cnic", value: form.cnic.trim(), endpoint: `/api/employees/check?field=cnic&value=${encodeURIComponent(form.cnic.trim())}` });

  const errors: FieldErrors = {};

  await Promise.all(
    checks.map(async ({ field, endpoint }) => {
      try {
        const res = await fetch(endpoint);
        if (res.ok) {
          const { exists } = await res.json();
          if (exists) {
            const labels: Record<string, string> = {
              employeeId: "This Employee ID is already taken",
              email:      "This email is already registered",
              cnic:       "This CNIC is already registered",
            };
            errors[field] = labels[field] ?? "Already exists";
          }
        }
      } catch {
        // Network error during check — we'll let the server catch it on submit
      }
    }),
  );

  return errors;
}

// ── Reusable UI primitives ─────────────────────────────────────────────────────
const inputBase =
  "w-full bg-white border rounded-xl px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all";

function inputCls(hasError?: boolean) {
  return `${inputBase} ${
    hasError
      ? "border-red-300 ring-1 ring-red-300 focus:ring-red-400"
      : "border-gray-200 focus:ring-gray-900"
  }`;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
      <AlertCircle className="w-3 h-3 shrink-0" />
      {message}
    </p>
  );
}

function Field({
  label,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
      {error ? (
        <FieldError message={error} />
      ) : hint ? (
        <p className="mt-1 text-xs text-gray-400">{hint}</p>
      ) : null}
    </div>
  );
}

function ServerErrorBanner({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="mx-6 mb-0 mt-4 bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-start gap-2.5">
      <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
      <p className="text-sm text-red-700">{message}</p>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function CreateEmployee() {
  const router = useRouter();

  const [step,         setStep]         = useState(1);
  const [form,         setForm]         = useState<FormState>(INITIAL_FORM);
  const [fieldErrors,  setFieldErrors]  = useState<FieldErrors>({});
  const [serverError,  setServerError]  = useState("");
  const [submitting,   setSubmitting]   = useState(false);
  const [checking,     setChecking]     = useState(false);
  const [departments,  setDepartments]  = useState<Department[]>([]);
  const [deptLoading,  setDeptLoading]  = useState(true);

  // ── Load departments ───────────────────────────────────────────────────
  useEffect(() => {
    setDeptLoading(true);
    fetch("/api/departments")
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => setDepartments(Array.isArray(data) ? data : []))
      .catch(() => setDepartments([]))
      .finally(() => setDeptLoading(false));
  }, []);

  // ── Field change handler ───────────────────────────────────────────────
  const setField = useCallback(
    (name: keyof FormState, value: string) => {
      setForm((prev) => ({ ...prev, [name]: value }));
      // Clear that field's error on change
      if (fieldErrors[name]) {
        setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
      }
      if (serverError) setServerError("");
    },
    [fieldErrors, serverError],
  );

  const handle = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setField(e.target.name as keyof FormState, e.target.value);

  // ── Step navigation ────────────────────────────────────────────────────
  function tryAdvance() {
    const errors = validateStep(step, form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setServerError("");
    setStep((s) => s + 1);
  }

  function goBack() {
    setFieldErrors({});
    setServerError("");
    setStep((s) => s - 1);
  }

  function jumpTo(target: number) {
    if (target >= step) return; // can only go back
    setFieldErrors({});
    setServerError("");
    setStep(target);
  }

  // ── Submit ─────────────────────────────────────────────────────────────
  async function handleSubmit() {
    // 1. Client-side validation for last step
    const localErrors = validateStep(step, form);
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      return;
    }

    setChecking(true);
    setServerError("");
    setFieldErrors({});

    // 2. Pre-flight duplicate check
    const dupeErrors = await checkDuplicates(form);
    setChecking(false);

    if (Object.keys(dupeErrors).length > 0) {
      setFieldErrors(dupeErrors);
      // Jump to step 1 since all unique fields are there
      setStep(1);
      setServerError("Some fields conflict with existing records. Please review the highlighted fields.");
      return;
    }

    // 3. Submit
    setSubmitting(true);
    try {
      const payload = {
        employeeId:            form.employeeId.trim(),
        firstName:             form.firstName.trim(),
        lastName:              form.lastName.trim(),
        email:                 form.email.trim()    || null,
        phone:                 form.phone.trim()    || null,
        cnic:                  form.cnic.trim()     || null,
        address:               form.address.trim()  || null,
        city:                  form.city.trim()     || null,
        country:               form.country.trim()  || "Pakistan",
        designation:           form.designation.trim()    || null,
        departmentId:          form.departmentId            || null,
        employmentType:        form.employmentType          || null,
        joiningDate:           form.joiningDate ? new Date(form.joiningDate).toISOString() : null,
        salary:                form.salary ? Number(form.salary) : null,
        status:                form.status,
        bankName:              form.bankName.trim()    || null,
        bankAccount:           form.bankAccount.trim() || null,
        emergencyContactName:  form.emergencyContactName.trim()  || null,
        emergencyContactPhone: form.emergencyContactPhone.trim() || null,
      };

      const res = await fetch("/api/employees", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(payload),
      });

      if (res.ok) {
        router.push("/dashboard/employees");
        return;
      }

      // 4. Handle server errors
      let data: { error?: string } = {};
      try { data = await res.json(); } catch { /* empty body */ }

      const msg = data?.error ?? "";

      // Map server P2002 messages to field errors
      const serverFieldMap: Array<[string, keyof FormState, string]> = [
        ["employeeId", "employeeId", "This Employee ID is already taken"],
        ["email",      "email",      "This email is already registered"],
        ["cnic",       "cnic",       "This CNIC is already registered"],
      ];

      let handled = false;
      for (const [keyword, field, userMsg] of serverFieldMap) {
        if (msg.toLowerCase().includes(keyword)) {
          setFieldErrors({ [field]: userMsg });
          setStep(1);
          setServerError("A conflict was detected. Please review the highlighted field.");
          handled = true;
          break;
        }
      }

      if (!handled) {
        setServerError(
          res.status === 409
            ? "A duplicate record was detected. Please check your inputs."
            : res.status >= 500
              ? "Server error — please try again. If this persists, contact support."
              : `Unexpected error (${res.status}): ${msg}`,
        );
      }
    } catch (err) {
      console.error("[CreateEmployee submit]", err);
      setServerError("Network error — please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const isLastStep = step === STEPS.length;

  // ── Render ─────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-full mx-auto">

        {/* Page header */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="text-sm text-gray-400 hover:text-gray-700 transition-colors flex items-center gap-1.5 mb-4"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900">New Employee</h1>
          <p className="text-sm text-gray-500 mt-1">
            Fill in the details to add a new team member
          </p>
        </div>

        {/* Step indicators */}
        <div className="flex items-center mb-8">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const done    = s.id < step;
            const current = s.id === step;
            return (
              <div key={s.id} className="flex items-center flex-1 last:flex-none">
                <button
                  onClick={() => jumpTo(s.id)}
                  disabled={!done}
                  className={`flex items-center gap-2 transition-all ${done ? "cursor-pointer" : "cursor-default"}`}
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${
                      current ? "border-blue-600 bg-blue-600 text-white"
                      : done   ? "border-emerald-500 bg-emerald-500 text-white"
                               : "border-gray-200 bg-white text-gray-400"
                    }`}
                  >
                    {done
                      ? <CheckCircle2 className="w-4 h-4" />
                      : <Icon className="w-4 h-4" />
                    }
                  </div>
                  <span
                    className={`text-sm font-medium hidden sm:block ${
                      current ? "text-gray-900"
                      : done   ? "text-emerald-600"
                               : "text-gray-400"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>

                {i < STEPS.length - 1 && (
                  <div className="flex-1 h-px mx-3 bg-gray-200 relative overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-emerald-500 transition-all duration-500"
                      style={{ width: done ? "100%" : "0%" }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Form card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

          {/* Step header */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-3">
            {(() => { const Icon = STEPS[step - 1].icon; return <Icon className="w-5 h-5 text-gray-400" />; })()}
            <div>
              <h2 className="font-semibold text-gray-900">{STEPS[step - 1].label}</h2>
              <p className="text-xs text-gray-400 mt-0.5">Step {step} of {STEPS.length}</p>
            </div>
          </div>

          {/* Server error banner — shown inside the card above the form fields */}
          {serverError && <ServerErrorBanner message={serverError} />}

          {/* Form body */}
          <div className="p-6 space-y-5">

            {/* ── STEP 1: Identity ────────────────────────────────────── */}
            {step === 1 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Employee ID" required hint={!fieldErrors.employeeId ? "Unique identifier e.g. EMP-001" : undefined} error={fieldErrors.employeeId}>
                    <input
                      name="employeeId"
                      value={form.employeeId}
                      onChange={handle}
                      placeholder="EMP-001"
                      autoComplete="off"
                      className={inputCls(!!fieldErrors.employeeId)}
                    />
                  </Field>

                  <Field label="Status">
                    <select name="status" value={form.status} onChange={handle} className={inputCls()}>
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s === "on-leave" ? "On Leave" : s.charAt(0).toUpperCase() + s.slice(1)}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="First Name" required error={fieldErrors.firstName}>
                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={handle}
                      placeholder="Ahmed"
                      className={inputCls(!!fieldErrors.firstName)}
                    />
                  </Field>

                  <Field label="Last Name" required error={fieldErrors.lastName}>
                    <input
                      name="lastName"
                      value={form.lastName}
                      onChange={handle}
                      placeholder="Khan"
                      className={inputCls(!!fieldErrors.lastName)}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Email" hint={!fieldErrors.email ? "Optional — must be unique" : undefined} error={fieldErrors.email}>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handle}
                      placeholder="ahmed@company.com"
                      autoComplete="off"
                      className={inputCls(!!fieldErrors.email)}
                    />
                  </Field>

                  <Field label="Phone" hint={!fieldErrors.phone ? "e.g. +923001234567" : undefined} error={fieldErrors.phone}>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handle}
                      placeholder="+92 300 1234567"
                      className={inputCls(!!fieldErrors.phone)}
                    />
                  </Field>
                </div>

                <Field label="CNIC" hint={!fieldErrors.cnic ? "Format: 12345-1234567-1 — must be unique" : undefined} error={fieldErrors.cnic}>
                  <input
                    name="cnic"
                    value={form.cnic}
                    onChange={handle}
                    placeholder="35202-1234567-1"
                    autoComplete="off"
                    className={inputCls(!!fieldErrors.cnic)}
                  />
                </Field>

                <Field label="Address">
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handle}
                    rows={2}
                    placeholder="House No. 12, Street 5, Block B..."
                    className={`${inputCls()} resize-none`}
                  />
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="City">
                    <input name="city" value={form.city} onChange={handle} placeholder="Lahore" className={inputCls()} />
                  </Field>
                  <Field label="Country">
                    <input name="country" value={form.country} onChange={handle} placeholder="Pakistan" className={inputCls()} />
                  </Field>
                </div>
              </>
            )}

            {/* ── STEP 2: Employment ──────────────────────────────────── */}
            {step === 2 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Designation">
                    <input
                      name="designation"
                      value={form.designation}
                      onChange={handle}
                      placeholder="Software Engineer"
                      className={inputCls()}
                    />
                  </Field>

                  <Field label="Department">
                    <select
                      name="departmentId"
                      value={form.departmentId}
                      onChange={handle}
                      disabled={deptLoading}
                      className={inputCls()}
                    >
                      <option value="">
                        {deptLoading ? "Loading…" : "— No Department —"}
                      </option>
                      {departments.map((d) => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Employment Type">
                    <select name="employmentType" value={form.employmentType} onChange={handle} className={inputCls()}>
                      <option value="">— Select Type —</option>
                      {EMPLOYMENT_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Joining Date">
                    <input
                      name="joiningDate"
                      type="date"
                      value={form.joiningDate}
                      onChange={handle}
                      max={new Date().toISOString().split("T")[0]}
                      className={inputCls()}
                    />
                  </Field>
                </div>

                <Field
                  label="Monthly Salary (PKR)"
                  hint={!fieldErrors.salary ? "Net monthly salary in Pakistani Rupees" : undefined}
                  error={fieldErrors.salary}
                >
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-medium pointer-events-none">
                      PKR
                    </span>
                    <input
                      name="salary"
                      type="number"
                      min="0"
                      step="500"
                      value={form.salary}
                      onChange={handle}
                      placeholder="50000"
                      className={`${inputCls(!!fieldErrors.salary)} pl-14`}
                    />
                  </div>
                </Field>

                {/* Employment preview card */}
                {(form.designation || form.employmentType || form.salary) && (
                  <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Preview</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold shrink-0">
                        {form.firstName?.[0] || "?"}{form.lastName?.[0] || ""}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">
                          {form.firstName || "First"} {form.lastName || "Last"}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {form.designation || "—"} · {form.employmentType || "—"}
                          {form.salary ? ` · PKR ${Number(form.salary).toLocaleString()}/mo` : ""}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* ── STEP 3: Banking ─────────────────────────────────────── */}
            {step === 3 && (
              <>
                <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-700 flex items-start gap-2">
                  <span className="text-base leading-none">🔒</span>
                  <span>Banking details are sensitive — only share with authorized payroll staff. Both fields are optional.</span>
                </div>

                <Field label="Bank Name">
                  <input
                    name="bankName"
                    value={form.bankName}
                    onChange={handle}
                    placeholder="HBL / MCB / UBL / Meezan…"
                    className={inputCls()}
                  />
                </Field>

                <Field
                  label="Bank Account / IBAN"
                  hint="e.g. PK36SCBL0000001123456702"
                >
                  <input
                    name="bankAccount"
                    value={form.bankAccount}
                    onChange={handle}
                    placeholder="PK36SCBL0000001123456702"
                    className={inputCls()}
                  />
                </Field>
              </>
            )}

            {/* ── STEP 4: Emergency Contact + Final Summary ────────────── */}
            {step === 4 && (
              <>
                <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-xs text-blue-700 flex items-start gap-2">
                  <span className="text-base leading-none">🚨</span>
                  <span>This person will be contacted in case of an emergency. Both fields are optional.</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Contact Name">
                    <input
                      name="emergencyContactName"
                      value={form.emergencyContactName}
                      onChange={handle}
                      placeholder="Ali Khan (Brother)"
                      className={inputCls()}
                    />
                  </Field>

                  <Field label="Contact Phone">
                    <input
                      name="emergencyContactPhone"
                      value={form.emergencyContactPhone}
                      onChange={handle}
                      placeholder="+92 300 9876543"
                      className={inputCls()}
                    />
                  </Field>
                </div>

                {/* Final summary */}
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                  <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-100">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Review Before Submitting
                    </p>
                  </div>
                  <div className="divide-y divide-gray-50 px-4">
                    {[
                      { label: "Employee ID",   value: form.employeeId },
                      { label: "Name",          value: `${form.firstName} ${form.lastName}` },
                      { label: "Email",         value: form.email         || "—" },
                      { label: "Phone",         value: form.phone         || "—" },
                      { label: "CNIC",          value: form.cnic          || "—" },
                      { label: "Designation",   value: form.designation   || "—" },
                      { label: "Dept.",         value: departments.find((d) => d.id === form.departmentId)?.name || "—" },
                      { label: "Type",          value: form.employmentType || "—" },
                      { label: "Joining Date",  value: form.joiningDate   || "—" },
                      { label: "Salary",        value: form.salary ? `PKR ${Number(form.salary).toLocaleString()}` : "—" },
                      { label: "Bank",          value: form.bankName      || "—" },
                      { label: "Status",        value: form.status },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex py-2 gap-4">
                        <span className="text-xs text-gray-400 w-28 shrink-0">{label}</span>
                        <span className="text-xs font-medium text-gray-800">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer navigation */}
          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                onClick={goBack}
                disabled={submitting || checking}
                className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
              >
                ← Back
              </button>
            ) : (
              <button
                onClick={() => router.back()}
                className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-400 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            )}

            {isLastStep ? (
              <button
                onClick={handleSubmit}
                disabled={submitting || checking}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {(submitting || checking) && (
                  <Loader2 className="w-4 h-4 animate-spin" />
                )}
                {checking   ? "Checking…"
                : submitting ? "Creating…"
                :              "✓ Create Employee"}
              </button>
            ) : (
              <button
                onClick={tryAdvance}
                className="px-6 py-2.5 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-700 transition-colors"
              >
                Continue →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}