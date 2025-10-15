import { useMemo, useState } from "react";
import {
  Info,
  Heart,
  MessageSquareText,
  Plus,
  X,
  MessageCircle,
} from "lucide-react";

function Modal({ open, onClose, title, children, actions }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-lg mx-auto my-6 max-h-[85vh] flex flex-col">
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white rounded-t-lg">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">{children}</div>
        {actions && (
          <div className="px-5 py-3 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-2 sticky bottom-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}

// Data produk dipindahkan dari src/data/phones.js agar terpusat di komponen ini
const phones = [
  {
    id: "p1",
    name: "Galaxy S24 Ultra",
    category: "Android",
    brand: "Samsung",
    price: 18999000,
    image:
      "https://images.samsung.com/id/smartphones/galaxy-s24-ultra/images/galaxy-s24-ultra-highlights-color-titanium-green-back-mo.jpg?imbypass=true",
    description:
      "Galaxy S24 Ultra menghadirkan rangka titanium, layar Dynamic AMOLED 6,8 inci 120Hz, kamera utama resolusi tinggi dengan zoom periskop, serta dukungan S Pen. Baterai besar dengan pengisian cepat dan performa AI onboard untuk foto, transkripsi, dan produktivitas. Cocok untuk pengguna power-user dan kreator konten.",
    colors: ["Black", "Titanium Gray", "Violet"],
  },
  {
    id: "p2",
    name: "iPhone 15 Pro",
    category: "iOS",
    brand: "Apple",
    price: 21999000,
    image:
      "https://static.retailworldvn.com/Products/Images/12220/318056/smartphone-iphone-15-pro-8gb-256gb-white-titanium-1-1.jpg",
    description:
      "iPhone 15 Pro memadukan rangka titanium ringan, USB‑C, dan chip A17 Pro yang sangat efisien. Kamera Pro memberi performa rendah cahaya lebih baik, video ProRes, dan fokus cepat. Dilengkapi tombol Action yang dapat dikustomisasi, serta masa pakai baterai seharian.",
    colors: ["Natural Titanium", "Blue", "Black"],
  },
  {
    id: "p3",
    name: "Xiaomi 14",
    category: "Android",
    brand: "Xiaomi",
    price: 12999000,
    image: "https://gizmologi.id/wp-content/uploads/2024/03/Xiaomi-14-APS.jpg",
    description:
      "Xiaomi 14 menonjol dengan kamera Leica Summilux, layar terang dengan akurasi warna tinggi, serta pengisian daya super cepat kabel dan nirkabel. Performa stabil untuk gaming dan multitugas.",
    colors: ["Black", "Green"],
  },
  {
    id: "p4",
    name: "Pixel 8 Pro",
    category: "Android",
    brand: "Google",
    price: 16999000,
    image:
      "https://m.media-amazon.com/images/I/71XEjCc4yLL._UF894,1000_QL80_.jpg",
    description:
      "Pixel 8 Pro mengandalkan fotografi komputasional terbaru Google, Magic Editor, dan fitur AI untuk pengolahan foto/suara. Layar LTPO 120Hz halus, pembaruan keamanan panjang, dan pengalaman Android bersih.",
    colors: ["Obsidian", "Porcelain", "Bay"],
  },
  {
    id: "p5",
    name: "OnePlus 12",
    category: "Android",
    brand: "OnePlus",
    price: 13999000,
    image:
      "https://asset.kompas.com/crops/Rxi-u-Zt_fbNdA0dZMvtmM9VS3c=/0x14:800x547/750x500/data/photo/2023/12/06/656fbab23c558.jpg",
    description:
      "OnePlus 12 memberikan performa flagship, sistem pendinginan efisien, dan baterai besar dengan pengisian sangat cepat. OxygenOS ringan membuat navigasi mulus.",
    colors: ["Flowy Emerald", "Silky Black"],
  },
  {
    id: "p6",
    name: "OPPO Find X7",
    category: "Android",
    brand: "OPPO",
    price: 14999000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzIhYmKUpKAh-INmsfQPFoeCoonssvNuXBDW1FJhN371LCoV5E6WaI7-d4mKePP31ULcY&usqp=CAU",
    description:
      "OPPO Find X7 hadir dengan desain premium, kamera kolaborasi Hasselblad, dan layar melengkung tajam untuk pengalaman multimedia yang imersif.",
    colors: ["Black", "Orange"],
  },
  {
    id: "p7",
    name: "vivo X100 Pro",
    category: "Android",
    brand: "vivo",
    price: 15999000,
    image:
      "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/90/MTA-170211266/vivo_vivo_x100_pro_5g_16-512gb_garansi_resmi_seluruh_indonesia_full08_dnl9b6zh.jpg",
    description:
      "vivo X100 Pro menonjol dengan optik ZEISS, stabilisasi tinggi untuk video, serta baterai yang tahan lama. Cocok untuk mobile photography.",
    colors: ["Black", "Blue"],
  },
  {
    id: "p8",
    name: "realme GT 6",
    category: "Android",
    brand: "realme",
    price: 8999000,
    image: "https://static2.realme.net/images/realme-gt-6/point/m/7.jpg",
    description:
      "realme GT 6 menawarkan value tinggi: layar 144Hz, chip kencang, dan fitur pengisian cepat. Ideal untuk gamer dan pengguna intensif.",
    colors: ["Mirror Silver", "Fluid Green"],
  },
  {
    id: "p9",
    name: "Infinix Zero 30",
    category: "Android",
    brand: "Infinix",
    price: 4999000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUPzBzKYy8ga_b3vhFC-92DzMWYzKq9fi6Y95gfSJCLzvnfufqTRKuTSXFBqXN5XCnoXk&usqp=CAU",
    description:
      "Infinix Zero 30 memberikan fitur kaya di harga terjangkau, termasuk perekaman 4K di kamera depan, layar AMOLED, dan baterai besar.",
    colors: ["Gold", "Green"],
  },
  {
    id: "p10",
    name: "POCO F6",
    category: "Android",
    brand: "POCO",
    price: 6499000,
    image:
      "https://indodana-web.imgix.net/assets/poco-f6-titanium.png?auto=compress",
    description:
      "POCO F6 adalah flagship killer dengan performa tinggi, pendinginan efisien, dan layar berkualitas. Cocok untuk yang mencari performa maksimal dengan budget moderat.",
    colors: ["Black", "Mint"],
  },
  {
    id: "p11",
    name: "ASUS ROG Phone 8",
    category: "Android",
    brand: "ASUS",
    price: 17999000,
    image:
      "https://indodana-web.imgix.net/assets/asus-rog-phone-8-pro-thumbnail.png?auto=compress",
    description:
      "ASUS ROG Phone 8 berfokus pada gaming hardcore dengan trigger ultrasonic AirTrigger, audio lantang, serta sistem pendingin canggih untuk sesi panjang.",
    colors: ["Phantom Black", "Storm Grey"],
  },
  {
    id: "p12",
    name: "Tecno Phantom X2",
    category: "Android",
    brand: "Tecno",
    price: 6999000,
    image:
      "https://cdn.kalvo.com/uploads/img/gallery/45151-tecno-phantom-x2-1.jpg",
    description:
      "Tecno Phantom X2 menawarkan desain unik dengan modul kamera menonjol, performa solid, dan baterai besar untuk penggunaan seharian.",
    colors: ["Silver", "Orange"],
  },
];

function formatPrice(idr) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
  }).format(idr);
}

export default function MainContent({ onAddToCart }) {
  const [favoriteIds, setFavoriteIds] = useState(() => new Set());
  const [infoPhone, setInfoPhone] = useState(null);
  const [commentPhone, setCommentPhone] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [commentsById, setCommentsById] = useState({});
  const [toast, setToast] = useState(null);

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setToast({ type: "success", text: "Berhasil dihapus dari favorit" });
      } else {
        next.add(id);
        setToast({ type: "success", text: "Berhasil ditambahkan ke favorit" });
      }
      return next;
    });
    setTimeout(() => setToast(null), 1500);
  };

  const handleSubmitComment = () => {
    if (!commentPhone || !commentText.trim()) return;
    setCommentsById((prev) => {
      const list = prev[commentPhone.id] || [];
      return { ...prev, [commentPhone.id]: [...list, commentText.trim()] };
    });
    setCommentText("");
    setCommentPhone(null);
    setToast({ type: "success", text: "Komentar berhasil dikirim" });
    setTimeout(() => setToast(null), 1500);
  };

  const gridPhones = useMemo(() => phones, []);

  return (
    <main className="max-w-6xl mx-auto px-4 py-6">
      <section className="mb-6 overflow-hidden rounded-xl">
        <div className="relative h-52 sm:h-64 w-full rounded-xl bg-[url('https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 h-full flex flex-col items-start justify-center px-6 text-white">
            <h2 className="text-2xl sm:text-3xl font-semibold">
              Platform HP Terbaik
            </h2>
            <p className="mt-1 text-sm sm:text-base text-white/90">
              Temukan smartphone favorit dengan harga terjangkau dan info
              lengkap.
            </p>
          </div>
        </div>
      </section>
      <h2 className="text-xl font-semibold mb-4">Yang Mungkin Anda Suka</h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {gridPhones.map((p) => (
          <article
            key={p.id}
            className="group rounded-xl border border-gray-200 overflow-hidden bg-white/80 backdrop-blur shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:ring-1 hover:ring-indigo-200 transition-all cursor-pointer"
          >
            <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = `https://picsum.photos/seed/${p.id}/800/600`;
                }}
              />
              <button
                className="absolute right-3 bottom-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:via-indigo-500 hover:to-violet-500 active:scale-[.98] transition-all shadow-sm"
                onClick={() => {
                  onAddToCart(p.id);
                  setToast({
                    type: "success",
                    text: "Ditambahkan ke keranjang",
                  });
                  setTimeout(() => setToast(null), 1500);
                }}
                title="Tambah ke keranjang"
              >
                <span className="inline-flex items-center justify-center bg-white/15 rounded-full p-1">
                  <Plus className="w-4 h-4" />
                </span>
                <span className="text-sm font-medium">Tambah</span>
              </button>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold leading-tight">{p.name}</h3>
                  <p className="text-sm text-gray-500">
                    {p.brand} · {p.category}
                  </p>
                </div>
                <span className="text-sm font-medium">
                  {formatPrice(p.price)}
                </span>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2">
                {p.description}
              </p>

              {p.colors && p.colors.length ? (
                <div className="pt-1 flex items-center gap-2 flex-wrap">
                  {p.colors.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-2 text-xs text-gray-600"
                    >
                      <span
                        className="inline-block w-3 h-3 rounded-full border border-gray-300"
                        style={{ backgroundColor: colorMap(c) }}
                      />
                      {c}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className="grid grid-cols-3 gap-2 pt-1">
                <button
                  className="inline-flex w-full justify-center items-center gap-1.5 px-3 py-1.5 rounded-md border border-gray-200 hover:bg-gray-50"
                  onClick={() => setInfoPhone(p)}
                >
                  <Info className="w-6 h-6 shrink-0" /> Info
                </button>

                <button
                  className={`inline-flex w-full justify-center items-center gap-1.5 px-3 py-1.5 rounded-md border border-gray-200 hover:bg-gray-50 ${
                    favoriteIds.has(p.id) ? "text-red-600" : ""
                  }`}
                  onClick={() => toggleFavorite(p.id)}
                >
                  <Heart
                    className={`w-6 h-6 shrink-0 ${
                      favoriteIds.has(p.id) ? "fill-red-600" : ""
                    }`}
                  />{" "}
                  Suka
                </button>

                <button
                  className="inline-flex w-full justify-center items-center gap-1.5 px-3 py-1.5 rounded-md border border-gray-200 hover:bg-gray-50"
                  onClick={() => {
                    setCommentPhone(p);
                    setCommentText("");
                  }}
                >
                  <MessageCircle className="w-6 h-6 shrink-0" /> Komentar
                </button>
              </div>
              {null}
            </div>
          </article>
        ))}
      </div>

      <Modal
        open={!!infoPhone || !!commentPhone}
        onClose={() => {
          setInfoPhone(null);
          setCommentPhone(null);
        }}
        title={
          infoPhone
            ? infoPhone.name
            : commentPhone
            ? `Komentar untuk ${commentPhone.name}`
            : ""
        }
        actions={
          infoPhone ? (
            <button
              onClick={() => setInfoPhone(null)}
              className="px-3 py-1.5 rounded-md bg-gray-900 text-white"
            >
              Tutup
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => setCommentPhone(null)}
                className="px-3 py-1.5 rounded-md border border-gray-300"
              >
                Batal
              </button>
              <button
                onClick={handleSubmitComment}
                className="px-3 py-1.5 rounded-md bg-blue-600 text-white"
              >
                Kirim
              </button>
            </div>
          )
        }
      >
        {infoPhone && (
          <div className="space-y-3">
            <img
              src={infoPhone.image}
              alt={infoPhone.name}
              className="w-full rounded-md"
            />
            <div className="text-sm text-gray-700">
              <p>
                <span className="font-medium">Brand:</span> {infoPhone.brand}
              </p>
              <p>
                <span className="font-medium">Kategori:</span>{" "}
                {infoPhone.category}
              </p>
              <p>
                <span className="font-medium">Harga:</span>{" "}
                {formatPrice(infoPhone.price)}
              </p>
              <p className="mt-2">{infoPhone.description}</p>
              {infoPhone.colors?.length ? (
                <p className="mt-1">
                  <span className="font-medium">Warna:</span>{" "}
                  {infoPhone.colors.join(", ")}
                </p>
              ) : null}
            </div>
          </div>
        )}

        {commentPhone && (
          <div className="space-y-3">
            {commentsById[commentPhone.id]?.length ? (
              <div>
                <p className="text-sm font-medium text-gray-700">
                  Komentar Sebelumnya
                </p>
                <ul className="mt-1 space-y-1 max-h-64 overflow-y-auto pr-1">
                  {commentsById[commentPhone.id].map((c, i) => (
                    <li key={i} className="text-sm text-gray-700">
                      • {c}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-sm text-gray-500">Belum ada komentar.</p>
            )}
            <textarea
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
              placeholder={`Tulis komentar untuk ${commentPhone.name}...`}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
          </div>
        )}
      </Modal>
      {toast && (
        <div
          className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-md text-white shadow-lg ${
            toast.type === "success" ? "bg-emerald-600" : "bg-gray-800"
          }`}
        >
          {toast.text}
        </div>
      )}
    </main>
  );
}

function colorMap(name) {
  const map = {
    Black: "#111827",
    "Titanium Gray": "#9CA3AF",
    Violet: "#7C3AED",
    "Natural Titanium": "#9B948A",
    Blue: "#2563EB",
    Green: "#16A34A",
    Obsidian: "#0B0F19",
    Porcelain: "#E5E7EB",
    Bay: "#1D4ED8",
    Orange: "#EA580C",
    Gold: "#F59E0B",
    Mint: "#34D399",
    Silver: "#9CA3AF",
    "Mirror Silver": "#9CA3AF",
    "Fluid Green": "#10B981",
    "Phantom Black": "#0F172A",
    "Storm Grey": "#94A3B8",
  };
  return map[name] || "#e5e7eb";
}
