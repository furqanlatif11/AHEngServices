"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Employee } from "@/types/employee"

export default function EmployeeDetail() {

  const { id } = useParams()

  const [employee, setEmployee] = useState<Employee | null>(null)

  useEffect(() => {

    fetch(`/api/employees/${id}`)
      .then(res => res.json())
      .then(data => setEmployee(data))

  }, [id])

  if (!employee) return <p>Loading...</p>

  return (

    <div className="p-6 max-w-xl">

      <h1 className="text-2xl font-bold mb-4">
        {employee.firstName} {employee.lastName}
      </h1>

      <div className="space-y-2">

        <p><b>Employee ID:</b> {employee.employeeId}</p>

        <p><b>Email:</b> {employee.email}</p>

        <p><b>Phone:</b> {employee.phone}</p>

        <p><b>Designation:</b> {employee.designation}</p>

        <p><b>Salary:</b> {employee.salary}</p>

        <p><b>Status:</b> {employee.status}</p>

      </div>

    </div>

  )
}