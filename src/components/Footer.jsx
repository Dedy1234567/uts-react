import { Github, Facebook, Instagram, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-10">
      <div className="bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-500 text-white">
        <div className="max-w-6xl mx-auto px-4 py-8 grid gap-6 sm:grid-cols-3">
          <div>
            <h4 className="font-semibold text-lg">E-Commerce HP</h4>
            <p className="text-sm/6 opacity-90 mt-2">
              Tempat mencari handphone favorit dengan harga bersaing dan
              informasi lengkap.
            </p>
          </div>
          <div>
            <h5 className="font-medium">Bantuan</h5>
            <ul className="mt-2 space-y-1 text-sm/6 opacity-90">
              <li>Panduan Belanja</li>
              <li>Pengiriman & Retur</li>
              <li>Kebijakan Privasi</li>
            </ul>
          </div>
          <div>
            <h5 className="font-medium">Berlangganan</h5>
            <p className="text-sm/6 opacity-90 mt-2">
              Dapatkan promo dan berita terbaru.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <input
                placeholder="Email kamu"
                className="w-full sm:w-auto flex-1 rounded-md px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500"
              />
              <button className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white text-sky-700 hover:bg-sky-50">
                <Send className="w-4 h-4" /> Kirim
              </button>
            </div>
            <h5 className="font-medium mt-4">Ikuti Kami</h5>
            <div className="mt-3 flex items-center gap-3">
              <a
                className="inline-flex p-2 rounded-full bg-white/15 hover:bg-white/25"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                className="inline-flex p-2 rounded-full bg-white/15 hover:bg-white/25"
                title="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                className="inline-flex p-2 rounded-full bg-white/15 hover:bg-white/25"
                title="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-4 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} E-Commerce HP. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
