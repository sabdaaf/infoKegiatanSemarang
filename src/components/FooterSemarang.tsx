import { PlaceHolderImages } from "@/lib/placeholder-images"

const DEFAULT_LOGO_DATA_URI = `data:image/svg+xml;utf8,${encodeURIComponent(`
  <svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'>
    <rect width='100%' height='100%' fill='%23ffffff' />
    <circle cx='60' cy='40' r='28' fill='%23ffffff' stroke='%23000000' stroke-width='3'/>
    <text x='60' y='46' font-size='10' font-family='sans-serif' font-weight='700' text-anchor='middle' fill='%238B0000'>PEMKOT</text>
    <text x='60' y='72' font-size='10' font-family='sans-serif' text-anchor='middle' fill='%238B0000'>SEMARANG</text>
  </svg>
`)}`

export default function FooterSemarang() {
  const logoUrl = PlaceHolderImages?.[0]?.imageUrl ?? DEFAULT_LOGO_DATA_URI

  return (
    <footer className="bg-white text-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col items-center">
          <img
            src={logoUrl}
            alt="Logo Pemerintah Kota Semarang"
            className="h-20 w-20 sm:h-24 sm:w-24 object-contain rounded-md p-1 bg-white border"
          />
          <p className="mt-4 text-center text-sm sm:text-base text-gray-700 max-w-2xl">
            Pemerintah Kota Semarang menyelenggarakan pelayanan publik secara transparan
            dan akuntabel untuk meningkatkan kesejahteraan masyarakat.
          </p>
          <p className="text-center text-sm sm:text-base text-gray-700 max-w-2xl mt-1">
            Informasi kegiatan dan layanan tersedia untuk seluruh warga kota Semarang.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-3">Tautan Terkait</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-gray-800"
                >
                  Website Resmi Pemkot Semarang
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-800">
                  Website Diskominfo
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-800">
                  Layanan Publik
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-800">
                  Peta Situs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Media Sosial</h3>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-800 font-bold"
              >
                F
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-800 font-bold"
              >
                I
              </a>
              <a
                href="#"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-800 font-bold"
              >
                X
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-800 font-bold"
              >
                Y
              </a>
            </div>
          </div>

          <div className="md:col-span-4 border-t pt-6 mt-6 text-sm text-gray-600">
            <address className="not-italic">
              Dinas Komunikasi dan Informatika Kota Semarang
              <br />
              Jl. Pemuda No.1, Semarang, Jawa Tengah
            </address>
            <div className="mt-3">&copy; {new Date().getFullYear()} Pemerintah Kota Semarang - Dinas Komunikasi dan Informatika</div>
          </div>
        </div>
      </div>
    </footer>
  )
}
