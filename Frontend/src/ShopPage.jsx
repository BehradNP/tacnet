import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import { Linkedin, Twitter, Github, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import HeroSlider from "./HeroSlider";
import ProductRow from "./ProductRow";




export default function ShopPage() {
const { addToCart } = useCart();

  // دسته‌بندی‌ها
  const categories = ["لپ‌تاپ", "موبایل", "سرور", "نرم‌افزار", "خدمات ابری"];

  // تصاویر اسلایدر
  const sliderImages = [
    "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600",
    "https://images.unsplash.com/photo-1526401485004-2fda9f4f6f4e?q=80&w=1600",
  ];

  // محصولات دسته‌بندی‌ها
const products = {
  "لپ‌تاپ": [
    { id: 1, title: "لپ‌تاپ ایسوس ROG Strix G16", price: "58,000,000", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400" },
    { id: 2, title: "لپ‌تاپ Dell XPS 15", price: "65,000,000", img: "https://images.unsplash.com/photo-1587202372775-98973a9f8f9c?q=80&w=400" },
    { id: 3, title: "لپ‌تاپ MacBook Pro 14", price: "95,000,000", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400" },
    { id: 4, title: "لپ‌تاپ HP Spectre x360", price: "62,000,000", img: "https://images.unsplash.com/photo-1587202372775-98973a9f8f9c?q=80&w=400" },
    { id: 5, title: "لپ‌تاپ Lenovo Legion 5 Pro", price: "60,000,000", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400" },
    { id: 6, title: "لپ‌تاپ MSI Stealth 15M", price: "57,000,000", img: "https://images.unsplash.com/photo-1587202372775-98973a9f8f9c?q=80&w=400" },
    { id: 7, title: "لپ‌تاپ Acer Predator Helios", price: "63,000,000", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400" },
  ],
  "موبایل": [
    { id: 8, title: "آیفون 15 پرو", price: "75,000,000", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=400" },
    { id: 9, title: "سامسونگ Galaxy S23 Ultra", price: "72,000,000", img: "https://images.unsplash.com/photo-1609947017136-3f985b8a0e66?q=80&w=400" },
    { id: 10, title: "شیائومی 13 پرو", price: "45,000,000", img: "https://images.unsplash.com/photo-1610945265064-7aa36b3d5643?q=80&w=400" },
    { id: 11, title: "وان‌پلاس 11", price: "48,000,000", img: "https://images.unsplash.com/photo-1610945265064-7aa36b3d5643?q=80&w=400" },
    { id: 12, title: "هواوی Mate 50 Pro", price: "50,000,000", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=400" },
    { id: 13, title: "نوکیا X30", price: "25,000,000", img: "https://images.unsplash.com/photo-1609947017136-3f985b8a0e66?q=80&w=400" },
    { id: 14, title: "سامسونگ Galaxy Z Fold 4", price: "85,000,000", img: "https://images.unsplash.com/photo-1609947017136-3f985b8a0e66?q=80&w=400" },
  ],
  "سرور": [
    { id: 15, title: "HP ProLiant DL380", price: "120,000,000", img: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?q=80&w=400" },
    { id: 16, title: "Dell PowerEdge R740", price: "140,000,000", img: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?q=80&w=400" },
    { id: 17, title: "Lenovo ThinkSystem SR650", price: "130,000,000", img: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?q=80&w=400" },
    { id: 18, title: "Cisco UCS C220", price: "135,000,000", img: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?q=80&w=400" },
    { id: 19, title: "Fujitsu PRIMERGY RX2540", price: "125,000,000", img: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?q=80&w=400" },
    { id: 20, title: "Supermicro SuperServer", price: "128,000,000", img: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?q=80&w=400" },
    { id: 21, title: "Huawei FusionServer Pro", price: "132,000,000", img: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?q=80&w=400" },
  ],
  "نرم‌افزار": [
    { id: 22, title: "لایسنس ویندوز 11 Pro", price: "5,000,000", img: "https://images.unsplash.com/photo-1581092339609-21d52f87d8e4?q=80&w=400" },
    { id: 23, title: "آفیس 365 اورجینال", price: "4,000,000", img: "https://images.unsplash.com/photo-1581092339609-21d52f87d8e4?q=80&w=400" },
    { id: 24, title: "آنتی‌ویروس Kaspersky", price: "1,200,000", img: "https://images.unsplash.com/photo-1581092339609-21d52f87d8e4?q=80&w=400" },
    { id: 25, title: "آنتی‌ویروس ESET NOD32", price: "1,000,000", img: "https://images.unsplash.com/photo-1581092339609-21d52f87d8e4?q=80&w=400" },
    { id: 26, title: "Adobe Photoshop", price: "3,500,000", img: "https://images.unsplash.com/photo-1581092339609-21d52f87d8e4?q=80&w=400" },
    { id: 27, title: "CorelDRAW Graphics Suite", price: "3,000,000", img: "https://images.unsplash.com/photo-1581092339609-21d52f87d8e4?q=80&w=400" },
    { id: 28, title: "AutoCAD 2024", price: "6,000,000", img: "https://images.unsplash.com/photo-1581092339609-21d52f87d8e4?q=80&w=400" },
  ],
  "خدمات ابری": [
    { id: 29, title: "سرور ابری ماهانه 4Core", price: "2,000,000", img: "https://images.unsplash.com/photo-1537432376769-00a7c2743977?q=80&w=400" },
    { id: 30, title: "سرور ابری سالانه 8Core", price: "20,000,000", img: "https://images.unsplash.com/photo-1537432376769-00a7c2743977?q=80&w=400" },
    { id: 31, title: "فضای ذخیره‌سازی ابری 1TB", price: "1,000,000", img: "https://images.unsplash.com/photo-1537432376769-00a7c2743977?q=80&w=400" },
    { id: 32, title: "CDN پرسرعت جهانی", price: "1,500,000", img: "https://images.unsplash.com/photo-1537432376769-00a7c2743977?q=80&w=400" },
    { id: 33, title: "Backup ابری روزانه", price: "1,200,000", img: "https://images.unsplash.com/photo-1537432376769-00a7c2743977?q=80&w=400" },
    { id: 34, title: "Email Hosting سازمانی", price: "800,000", img: "https://images.unsplash.com/photo-1537432376769-00a7c2743977?q=80&w=400" },
    { id: 35, title: "Kubernetes Cluster ابری", price: "10,000,000", img: "https://images.unsplash.com/photo-1537432376769-00a7c2743977?q=80&w=400" },
  ]
};


  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white">

<header className="border-b border-slate-200 bg-white">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
    <div className="flex items-center gap-2">
      <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-blue-400" />
      <span className="font-bold text-slate-900">شرکت آی‌تی</span>
    </div>
    <nav className="flex items-center gap-6">
      <Link to="/" className="text-sm text-slate-700 hover:text-blue-700">خانه</Link>
      <Link to="/shop" className="text-sm text-blue-700 font-semibold">فروشگاه</Link>
    </nav>
  </div>
</header>

      {/* Mini Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-3 flex gap-4 overflow-x-auto">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => {
                const el = document.getElementById(c);
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="shrink-0 rounded-xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

        <div className="mt-6">
            <HeroSlider />
        </div>


    

      {/* Products by Category */}
      {/* <main className="flex-grow mx-auto max-w-7xl px-4 py-10 space-y-12">
        {categories.map((cat) => (
          <section key={cat}>
            <h2 className="text-xl font-bold text-slate-900 mb-4">{cat}</h2>
            <div className="flex gap-4 overflow-x-auto pb-4">
              {products[cat].map((p) => (
                <div
                  key={p.id}
                  className="min-w-[200px] rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-4 flex flex-col"
                >
                  <img src={p.img} alt={p.title} className="h-32 w-full object-cover rounded-xl" />
                  <div className="mt-3 font-semibold text-slate-900">{p.title}</div>
                  <div className="text-sm text-slate-500">{p.price} تومان</div>
                  <button
                    onClick={() => addToCart(p)}
                    className="mt-auto inline-flex items-center justify-center gap-1 rounded-xl bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
                  >
                    افزودن به سبد <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main> */}

        <section id="لپ‌تاپ">
            <ProductRow title="لپ‌تاپ" items={products["لپ‌تاپ"]} />
        </section>

        <section id="موبایل">
            <ProductRow title="موبایل" items={products["موبایل"]} />
        </section>

        <section id="سرور">
            <ProductRow title="سرور" items={products["سرور"]} />
        </section>

        <div className="mt-6">
            <HeroSlider />
        </div>

        <section id="نرم‌افزار">
            <ProductRow title="نرم‌افزار" items={products["نرم‌افزار"]} />
        </section>

        <section id="خدمات ابری">
            <ProductRow title="خدمات ابری" items={products["خدمات ابری"]} />
        </section>



       <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-blue-400" />
                <span className="text-base font-bold text-slate-900">شرکت آی‌تی</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                ارائه‌دهنده راهکارهای نوآورانه در حوزه نرم‌افزار، ابر و امنیت اطلاعات.
              </p>
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">محصولات</div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li><a className="hover:text-blue-700" href="#">پرتال سازمانی</a></li>
                <li><a className="hover:text-blue-700" href="#">داشبورد مدیریتی</a></li>
                <li><a className="hover:text-blue-700" href="#">راهکار ابری</a></li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">منابع</div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li><a className="hover:text-blue-700" href="#">مستندات</a></li>
                <li><a className="hover:text-blue-700" href="#">وبلاگ</a></li>
                <li><a className="hover:text-blue-700" href="#">پرسش‌های متداول</a></li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">شبکه‌های اجتماعی</div>
              <div className="mt-3 flex items-center gap-3">
                <a href="#" className="rounded-xl p-2 ring-1 ring-slate-200 hover:bg-slate-50"><Linkedin className="h-4 w-4" /></a>
                <a href="#" className="rounded-xl p-2 ring-1 ring-slate-200 hover:bg-slate-50"><Twitter className="h-4 w-4" /></a>
                <a href="#" className="rounded-xl p-2 ring-1 ring-slate-200 hover:bg-slate-50"><Github className="h-4 w-4" /></a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row">
            <span>© {new Date().getFullYear()} گروه وبیا | تمامی حقوق محفوظ است.</span>
            <div className="flex items-center gap-4">
              <a className="hover:text-blue-700" href="#">قوانین و مقررات</a>
              <a className="hover:text-blue-700" href="#">حریم خصوصی</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
