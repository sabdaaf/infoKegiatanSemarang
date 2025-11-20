import React from "react"

export type AgendaRow = {
  no: number | string
  kegiatan: string
  tanggal: string
  jam: string
  tempat: string
}

interface TableAgendaProps {
  daftarAgenda: AgendaRow[]
}

export default function TableAgenda({ daftarAgenda }: TableAgendaProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full table-auto border-collapse border border-gray-300 text-sm">
        <thead>
          <tr className="bg-[#FFD700]">
            <th className="px-4 py-2 text-left font-semibold text-gray-800 border-r border-gray-300">No</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-800 border-r border-gray-300">Kegiatan</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-800 border-r border-gray-300">Tanggal</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-800 border-r border-gray-300">Jam</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-800">Tempat</th>
          </tr>
        </thead>
        <tbody>
          {daftarAgenda.map((row, idx) => (
            <tr
              key={row.no ?? idx}
              className={idx % 2 === 1 ? "bg-gray-50" : "bg-white"}
            >
              <td className="px-4 py-3 border-t border-gray-200">{row.no}</td>
              <td className="px-4 py-3 border-t border-gray-200">{row.kegiatan}</td>
              <td className="px-4 py-3 border-t border-gray-200">{row.tanggal}</td>
              <td className="px-4 py-3 border-t border-gray-200">{row.jam}</td>
              <td className="px-4 py-3 border-t border-gray-200">{row.tempat}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
