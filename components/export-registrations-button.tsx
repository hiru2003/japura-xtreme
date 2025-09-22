"use client"

import { useState } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { Button } from "@/components/ui/button"
import * as XLSX from "xlsx"

type FirestoreDoc = Record<string, unknown>

export default function ExportRegistrationsButton() {
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = async () => {
    try {
      setIsExporting(true)
      if (!db) throw new Error("Firestore database not available")

      const snap = await getDocs(collection(db, "team-registrations"))
      const rows: FirestoreDoc[] = []

      snap.forEach((doc) => {
        const data = doc.data() as any
        // Flatten members for easier Excel view
        const memberFields: Record<string, string> = {}
        if (Array.isArray(data?.members)) {
          data.members.forEach((m: any, idx: number) => {
            const n = idx + 1
            memberFields[`Member ${n} Name`] = m?.name ?? ""
            memberFields[`Member ${n} Email`] = m?.email ?? ""
            memberFields[`Member ${n} Phone`] = m?.phone ?? ""
            memberFields[`Member ${n} Year`] = m?.yearOfDegree ?? ""
          })
        }

        rows.push({
          id: doc.id,
          teamName: data?.teamName ?? "",
          universityName: data?.universityName ?? "",
          facultyName: data?.facultyName ?? "",
          numberOfMembers: data?.numberOfMembers ?? "",
          status: data?.status ?? "",
          submittedAt: data?.submittedAt?.toDate ? data.submittedAt.toDate().toISOString() : (data?.submittedAt ?? ""),
          ...memberFields,
        })
      })

      const ws = XLSX.utils.json_to_sheet(rows)
      const wb = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(wb, ws, "Registrations")

      const fileName = `team-registrations-${new Date().toISOString().slice(0,10)}.xlsx`
      XLSX.writeFile(wb, fileName)
    } catch (err) {
      console.error("Export failed:", err)
      alert("Export failed. Please try again.")
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <Button onClick={handleExport} disabled={isExporting} className="border-accent hover:bg-accent hover:text-background bg-transparent">
      {isExporting ? "Exporting..." : "Download Registrations (.xlsx)"}
    </Button>
  )
}


