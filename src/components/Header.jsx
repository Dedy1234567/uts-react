import { ShoppingCart, Search, User } from "lucide-react";

export default function Header({ cartCount = 0 }) {
  return (
    <header className="sticky top-0 z-30 bg-white/70 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-sky-500 shadow-sm" />
          <h1 className="text-xl font-semibold bg-gradient-to-r from-indigo-700 to-sky-600 bg-clip-text text-transparent">
            Konter HP Dedy
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-white/60 hover:bg-white transition-colors">
            <Search className="w-4 h-4 text-gray-500" />
            <input
              placeholder="Cari handphone..."
              className="bg-transparent outline-none text-sm w-40"
            />
          </div>
          <button className="relative inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-white/60 hover:bg-white transition-colors">
            <ShoppingCart className="w-5 h-5" />
            <span className="text-sm font-medium">Keranjang</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 inline-flex items-center justify-center text-xs font-medium bg-rose-500 text-white rounded-full w-5 h-5 shadow">
                {cartCount}
              </span>
            )}
          </button>
          <button className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 bg-white/60 hover:bg-white">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
