"use client"

import React, { useState } from "react"
import TableAgenda, { AgendaRow } from "./TableAgenda"

const agendaHariIni: AgendaRow[] = [
	{ no: 1, kegiatan: "Rapat Koordinasi", tanggal: "20 Nov 2025", jam: "08:00", tempat: "Balai Kota" },
	{ no: 2, kegiatan: "Sosialisasi Program", tanggal: "20 Nov 2025", jam: "13:00", tempat: "Diskominfo" },
]

const agendaBesok: AgendaRow[] = [
	{ no: 1, kegiatan: "Kunjungan Lapangan", tanggal: "21 Nov 2025", jam: "09:00", tempat: "Kelurahan Tembalang" },
	{ no: 2, kegiatan: "Rapat Proyek", tanggal: "21 Nov 2025", jam: "14:00", tempat: "Ruang Rapat A" },
]

export default function AgendaTabs() {
	const [tab, setTab] = useState<"hari-ini" | "besok">("hari-ini")

	const daftarAgenda = tab === "hari-ini" ? agendaHariIni : agendaBesok

	return (
		<section className="w-full">
			<div className="flex flex-col items-center mb-6">
				<div className="flex gap-3">
					<button
						onClick={() => setTab("hari-ini")}
						aria-pressed={tab === "hari-ini"}
						className={`px-4 py-2 rounded-md font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
							tab === "hari-ini" ? "bg-[#8B0000] text-white" : "bg-gray-200 text-gray-700"
						}`}
					>
						Agenda Hari Ini
					</button>

					<button
						onClick={() => setTab("besok")}
						aria-pressed={tab === "besok"}
						className={`px-4 py-2 rounded-md font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
							tab === "besok" ? "bg-[#8B0000] text-white" : "bg-gray-200 text-gray-700"
						}`}
					>
						Agenda Besok
					</button>
				</div>
			</div>

			<div className="mx-auto max-w-5xl">
				<TableAgenda daftarAgenda={daftarAgenda} />
			</div>
		</section>
	)
}
