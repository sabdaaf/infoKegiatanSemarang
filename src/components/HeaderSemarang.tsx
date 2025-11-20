"use client"

import React, { useEffect, useState } from "react"
import { Button } from "./ui/button"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const DEFAULT_LOGO_DATA_URI = `data:image/svg+xml;utf8,${encodeURIComponent(`
	<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'>
		<rect width='100%' height='100%' fill='%23ffffff' />
		<circle cx='60' cy='40' r='28' fill='%23ffffff' stroke='%23000000' stroke-width='3'/>
		<text x='60' y='46' font-size='10' font-family='sans-serif' font-weight='700' text-anchor='middle' fill='%238B0000'>PEMKOT</text>
		<text x='60' y='72' font-size='10' font-family='sans-serif' text-anchor='middle' fill='%238B0000'>SEMARANG</text>
	</svg>
`)}`

function useWIBTime() {
	const [time, setTime] = useState(() => new Date())

	useEffect(() => {
		const tick = () => setTime(new Date())
		const id = setInterval(tick, 1000)
		return () => clearInterval(id)
	}, [])

	const formatter = new Intl.DateTimeFormat("id-ID", {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: false,
		timeZone: "Asia/Jakarta",
	})

	return formatter.format(time)
}

const HeaderSemarang: React.FC = () => {
	const logoUrl = PlaceHolderImages?.[0]?.imageUrl ?? DEFAULT_LOGO_DATA_URI
	const time = useWIBTime()
	const [tab, setTab] = useState<"today" | "tomorrow">("today")

	return (
		<header className="bg-[#8B0000] text-white">
			<div className="max-w-7xl mx-auto px-4 py-4 sm:py-6">
				<div className="flex items-center justify-between gap-4">
					<div className="flex items-center gap-3 min-w-0">
						<img
							src={logoUrl}
							alt="Logo Pemerintah Kota Semarang"
							className="h-12 w-12 sm:h-16 sm:w-16 object-contain rounded-md bg-white p-1"
						/>
						<div className="hidden sm:block">
							<div className="text-sm opacity-90">PEMERINTAH KOTA</div>
							<div className="text-lg font-semibold">SEMARANG</div>
						</div>
					</div>

					<div className="flex-1 text-center px-2">
						<h1 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-extrabold leading-tight uppercase">
							INFORMASI KEGIATAN PEMERINTAH KOTA SEMARANG
						</h1>
					</div>

					<div className="flex flex-col items-end min-w-[110px]">
						<div className="text-sm sm:text-base font-medium">WIB</div>
						<div className="font-mono text-lg sm:text-xl">{time}</div>
					</div>
				</div>

				<div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
					<div className="flex-1 flex justify-center sm:justify-start">
						<Button
							size="sm"
							variant={tab === "today" ? "default" : "outline"}
							onClick={() => setTab("today")}
							aria-pressed={tab === "today"}
						>
							AGENDA HARI INI
						</Button>
						<Button
							size="sm"
							variant={tab === "tomorrow" ? "default" : "outline"}
							onClick={() => setTab("tomorrow")}
							className="ml-2"
							aria-pressed={tab === "tomorrow"}
						>
							AGENDA BESOK
						</Button>
					</div>
				</div>
			</div>
		</header>
	)
}

export default HeaderSemarang

