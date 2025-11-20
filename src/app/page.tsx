import React from "react"
import HeaderSemarang from "@/components/HeaderSemarang"
import FooterSemarang from "@/components/FooterSemarang"
import AgendaTabs from "@/components/AgendaTabs"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

async function fetchBerita() {
  try {
    const res = await fetch("/berita")
    if (!res.ok) return []
    const json = await res.json()
    return Array.isArray(json) ? json : []
  } catch (e) {
    return []
  }
}

export default async function Page() {
  const berita = await fetchBerita()

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <HeaderSemarang />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <section className="mb-10">
          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase">AGENDA HARI INI</h2>
          </div>
          <AgendaTabs />
        </section>

        <section className="mt-12">
          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold">Berita Terbaru</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {berita.slice(0, 9).map((b: any, i: number) => (
              <Card key={b.id ?? i} className="hover:shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{b.judul ?? "-"}</CardTitle>
                  <CardDescription>{b.kategori ?? "Umum"} • {b.tanggal ?? "-"}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700">{b.deskripsi ?? "Tidak ada deskripsi singkat."}</p>
                </CardContent>
              </Card>
            ))}
            {berita.length === 0 && (
              <div className="col-span-full text-center text-gray-500">Belum ada berita untuk ditampilkan.</div>
            )}
          </div>
        </section>
      </main>

      <FooterSemarang />
    </div>
  )
}
