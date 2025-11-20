"use client"

import React, { useState } from "react"
import { Button } from "./ui/button"
import TableAgenda, { AgendaRow } from "./TableAgenda"

const DUMMY_TODAY: AgendaRow[] = [
  { no: 1, kegiatan: "Rapat Koordinasi", tanggal: "20 Nov 2025", jam: "08:00", tempat: "Balai Kota" },
  { no: 2, kegiatan: "Sosialisasi Program", tanggal: "20 Nov 2025", jam: "13:00", tempat: "Diskominfo" },
]

const DUMMY_TOMORROW: AgendaRow[] = [
  { no: 1, kegiatan: "Kunjungan Kerja", tanggal: "21 Nov 2025", jam: "09:00", tempat: "Kecamatan" },
  { no: 2, kegiatan: "Workshop", tanggal: "21 Nov 2025", jam: "14:00", tempat: "Gedung Serbaguna" },
]

export default function AgendaTabs() {
  const [tab, setTab] = useState<"today" | "tomorrow">("today")

  const daftarAgenda = tab === "today" ? DUMMY_TODAY : DUMMY_TOMORROW

  return (
    <section className="w-full">
      <div className="flex flex-col items-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold uppercase">{tab === "today" ? "AGENDA HARI INI" : "AGENDA BESOK"}</h2>
      </div>

      <div className="flex gap-3 justify-center mb-6">
        <Button size="sm" variant={tab === "today" ? "default" : "outline"} onClick={() => setTab("today")}>Agenda Hari Ini</Button>
        <Button size="sm" variant={tab === "tomorrow" ? "default" : "outline"} onClick={() => setTab("tomorrow")}>Agenda Besok</Button>
      </div>

      <div className="mx-auto max-w-5xl">
        <TableAgenda daftarAgenda={daftarAgenda} />
      </div>
    </section>
  )
}
