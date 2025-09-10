import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  Menu,
  X,
  CheckCircle2,
  Server,
  ShieldCheck,
  Cloud,
  Code2,
  Smartphone,
  BarChart3,
  Mail,
  MapPin,
  Phone,
  Linkedin,
  Twitter,
  Github,
  ArrowRight,
  ArrowUp,
  Search
} from "lucide-react";

// --- Utility: Smooth scroll to section by id
const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// --- Motion variants
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } }
};

// --- Data
const NAV = [
  { id: "hero", label: "خانه" },
  { id: "about", label: "درباره ما" },
  { id: "services", label: "خدمات" },
  { id: "portfolio", label: "نمونه‌کارها" },
  { id: "testimonials", label: "مشتریان" },
  { id: "contact", label: "تماس" },
  { id: "shop", label: "فروشگاه", path: "/shop" }
];

const SERVICES = [
  {
    title: "زیرساخت و سرور",
    desc: "طراحی، پیاده‌سازی و مانیتورینگ زیرساخت‌های امن و مقیاس‌پذیر.",
    icon: Server
  },
  {
    title: "امنیت اطلاعات",
    desc: "ارزیابی امنیت، سخت‌سازی و پایش تهدیدات سازمان.",
    icon: ShieldCheck
  },
  {
    title: "ابر و DevOps",
    desc: "مهاجرت به ابر، CI/CD و اتوماسیون فرایندهای توسعه.",
    icon: Cloud
  },
  {
    title: "توسعه نرم‌افزار",
    desc: "طراحی و توسعه اپلیکیشن‌های وب و موبایل مطابق نیاز کسب‌وکار.",
    icon: Code2
  },
  {
    title: "اپلیکیشن‌های موبایل",
    desc: "ساخت اپ‌های کراس‌پلتفرم سریع، سبک و پایدار.",
    icon: Smartphone
  },
  {
    title: "داده و تحلیل",
    desc: "داشبوردهای مدیریتی، هوش تجاری و تحلیل داده.",
    icon: BarChart3
  }
];

const PROJECTS = [
  {
    title: "داشبورد مانیتورینگ زیرساخت",
    tag: "DevOps",
    img:
      "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "سامانه مدیریت مشتریان (CRM)",
    tag: "Web App",
    img:
      "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "مهاجرت به ابر و بهینه‌سازی هزینه",
    tag: "Cloud",
    img:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "اپلیکیشن موبایل سفارش‌گیری",
    tag: "Mobile",
    img:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "پرتال داخلی سازمان",
    tag: "Intranet",
    img:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "سیستم گزارش‌گیری مدیریت",
    tag: "Analytics",
    img:
      "https://images.unsplash.com/photo-1551281044-8af38b9b7ae5?q=80&w=1600&auto=format&fit=crop"
  }
];

const TESTIMONIALS = [
  {
    name: "شرکت زانا فناوران نوین",
    role: "مدیر فناوری",
    quote:
      "همکاری با این تیم تجربه‌ای امن، منظم و نتیجه‌گرا بود. پروژه‌ها دقیق و به‌موقع تحویل شد.",
    avatar:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "گروه ب",
    role: "مدیر عامل",
    quote:
      "از کیفیت کدنویسی و زیرساخت بسیار راضی هستیم. پشتیبانی عالی و پاسخ‌گو.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "استارتاپ ج",
    role: "Product Owner",
    quote:
      "بهترین انتخاب برای توسعه سریع و مقیاس‌پذیر. تیم مسلط به DevOps و Cloud.",
    avatar:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop"
  }
];

const STATS = [
  { k: "+120", v: "پروژه موفق" },
  { k: "98%", v: "رضایت مشتری" },
  { k: ">30", v: "متخصص فعال" },
  { k: "24/7", v: "پشتیبانی" }
];
// --- Shop Products (15 items)
const PRODUCTS = [
  {
    title: "لپ‌تاپ حرفه‌ای Dell XPS 15",
    desc: "مناسب برنامه‌نویسی و طراحی گرافیک با پردازنده نسل ۱۲",
    price: "65,000,000 تومان",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "مانیتور 4K UltraSharp",
    desc: "صفحه نمایش باکیفیت بالا برای کارهای تخصصی",
    price: "18,500,000 تومان",
    img: "https://images.unsplash.com/photo-1587202372775-e229f172b9b3?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "گوشی هوشمند Samsung Galaxy S23",
    desc: "دوربین حرفه‌ای، سرعت بالا و طراحی مدرن",
    price: "42,000,000 تومان",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "هدفون بی‌سیم Sony WH-1000XM5",
    desc: "کاهش نویز فوق‌العاده و کیفیت صدای عالی",
    price: "12,000,000 تومان",
    img: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "میکروفون USB حرفه‌ای",
    desc: "مناسب پادکست، ضبط صدا و استریم",
    price: "6,500,000 تومان",
    img: "https://images.unsplash.com/photo-1610992002975-99c7f8a4e3cb?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "کیبورد مکانیکی RGB",
    desc: "کلیدهای مکانیکی با نورپردازی RGB",
    price: "3,200,000 تومان",
    img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "ماوس گیمینگ Logitech G502",
    desc: "دقت بالا و قابلیت تنظیم وزن",
    price: "2,100,000 تومان",
    img: "https://images.unsplash.com/photo-1587202372634-b4a6b8a1c4a5?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "سرور HP ProLiant DL380",
    desc: "راهکار قدرتمند برای دیتاسنتر و مجازی‌سازی",
    price: "185,000,000 تومان",
    img: "https://images.unsplash.com/photo-1587206669204-f1f94692e96a?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "دوربین Canon EOS R6",
    desc: "کیفیت تصویربرداری حرفه‌ای برای عکاسان",
    price: "98,000,000 تومان",
    img: "https://images.unsplash.com/photo-1519183071298-a2962be90b8e?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "پروژکتور 4K",
    desc: "نمایشگر بزرگ با رزولوشن بالا برای جلسات و سینما خانگی",
    price: "35,000,000 تومان",
    img: "https://images.unsplash.com/photo-1581090700227-4c4e7f04f8ca?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "هارد اکسترنال 2 ترابایت",
    desc: "ذخیره‌سازی سریع و امن اطلاعات",
    price: "4,800,000 تومان",
    img: "https://images.unsplash.com/photo-1607860108855-6c7dbe1a7f5f?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "مودم و روتر وای‌فای 6",
    desc: "اینترنت پرسرعت برای خانه و دفتر",
    price: "3,900,000 تومان",
    img: "https://images.unsplash.com/photo-1590156116276-98f6043d4d23?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "پرینتر لیزری HP",
    desc: "پرینتر چندکاره با سرعت بالا",
    price: "7,600,000 تومان",
    img: "https://images.unsplash.com/photo-1589712239895-9f1bc5eac29a?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "تبلت iPad Pro 12.9",
    desc: "مناسب طراحی دیجیتال و کارهای چندرسانه‌ای",
    price: "52,000,000 تومان",
    img: "https://images.unsplash.com/photo-1609921212029-20d5e11e7c4d?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "صندلی ارگونومیک اداری",
    desc: "طراحی استاندارد برای راحتی طولانی مدت",
    price: "9,500,000 تومان",
    img: "https://images.unsplash.com/photo-1616628182501-6ea8c9d7a8f3?q=80&w=800&auto=format&fit=crop"
  }
];


export default function CorporateSite() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) => p.title.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen scroll-smooth bg-gradient-to-b from-blue-50 to-white text-slate-800">
      {/* Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-slate-200/60">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-blue-400 shadow-md" />
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-slate-900">
                شرکت آی‌تی
              </span>
              <span className="text-xs text-slate-500">راهکارهای هوشمند برای رشد کسب‌وکار</span>
            </div>
          </div>

<div className="hidden items-center gap-6 md:flex">
  {NAV.map((n) =>
    n.path ? (
      <Link
        key={n.id}
        to={n.path}
        className="text-sm text-slate-700 hover:text-blue-700 transition-colors"
      >
        {n.label}
      </Link>
    ) : (
      <button
        key={n.id}
        onClick={() => scrollToId(n.id)}
        className="text-sm text-slate-700 hover:text-blue-700 transition-colors"
      >
        {n.label}
      </button>
    )
  )}

    <Link
    to="/register"
    className="inline-flex items-center gap-1 rounded-2xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 active:scale-[0.98]"
  >
    ثبت‌نام
  </Link>

  <button
    onClick={() => scrollToId("contact")}
    className="inline-flex items-center gap-1 rounded-2xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 active:scale-[0.98]"
  >
    درخواست مشاوره <ArrowRight className="h-4 w-4" />

  </button>
</div>


          <button
            className="md:hidden rounded-xl p-2 hover:bg-slate-100"
            onClick={() => setMobileOpen((s) => !s)}
            aria-label="toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white/80 backdrop-blur">
            <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-2">
             {NAV.map((n) =>
                n.path ? (
                  <Link
                    key={n.id}
                    to={n.path}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-2 py-2 text-right text-slate-700 hover:bg-slate-100"
                  >
                    {n.label}
                  </Link>
                   ) : (
                  <button
                    key={n.id}
                    onClick={() => {
                      scrollToId(n.id);
                      setMobileOpen(false);
                    }}
                    className="rounded-xl px-2 py-2 text-right text-slate-700 hover:bg-slate-100"
                  >
                    {n.label}
                  </button>
                )
              )}

              <Link
              to="/register"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              ثبت‌نام
            </Link>


              <button
                onClick={() => {
                  scrollToId("contact");
                  setMobileOpen(false);
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                درخواست مشاوره <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="hero" className="relative">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-200/60 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pt-36 pb-20 md:grid-cols-2">
          <motion.div variants={stagger} initial="hidden" animate="show" className="order-2 md:order-1">
            <motion.h1 variants={fadeUp} className="text-3xl md:text-5xl font-black leading-tight text-slate-900">
              راهکارهای یکپارچه‌ی <span className="text-blue-700">فناوری اطلاعات</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-4 text-slate-600 md:text-lg">
              از ایده تا اجرا در کنار شما هستیم—توسعه نرم‌افزار، ابر، امنیت و زیرساخت؛
              همه در یک تیم حرفه‌ای.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollToId("services")}
                className="rounded-2xl bg-blue-600 px-5 py-3 text-white font-semibold shadow hover:bg-blue-700"
              >
                مشاهده خدمات
              </button>
              <button
                onClick={() => scrollToId("portfolio")}
                className="rounded-2xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                نمونه‌کارها
              </button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.v} className="rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-slate-200">
                  <div className="text-xl md:text-2xl font-extrabold text-blue-700">{s.k}</div>
                  <div className="text-xs text-slate-500">{s.v}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop"
                alt="IT team collaboration"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-blue-400/10" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">چرا ما؟</h2>
            <p className="mt-4 leading-8 text-slate-600">
              تیم ما با تمرکز بر کیفیت کدنویسی، معماری صحیح و امنیت، راهکارهایی ارائه می‌دهد که
              به‌صورت واقعی به رشد کسب‌وکار شما کمک می‌کند.
            </p>
            <ul className="mt-6 space-y-3 text-slate-700">
              {[
                "رویکرد نتیجه‌گرا و زمان‌بندی دقیق",
                "استانداردهای کدنویسی، تست و CI/CD",
                "پوشش کامل از کشف نیاز تا استقرار و نگه‌داری"
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 text-blue-600" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="relative overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200">
              <img
                src="https://images.unsplash.com/photo-1526401485004-2fda9f4f6f4e?q=80&w=1600&auto=format&fit=crop"
                alt="About our company"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/0 via-blue-700/0 to-blue-500/10" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">خدمات ما</h2>
            <p className="text-sm text-slate-600">آنچه برای موفقیت دیجیتال نیاز دارید</p>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {SERVICES.map((s) => (
              <motion.div
                variants={fadeUp}
                key={s.title}
                className="group rounded-3xl bg-gradient-to-b from-slate-50 to-white p-6 ring-1 ring-slate-200 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-700">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-slate-600">{s.desc}</p>
                <button className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline">
                  اطلاعات بیشتر <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">نمونه‌کارها</h2>
            <p className="mt-1 text-sm text-slate-600">بخشی از پروژه‌های اخیر ما</p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="جستجو بر اساس عنوان یا تگ…"
              className="w-full rounded-2xl border border-slate-300 bg-white py-2 pl-3 pr-9 text-sm outline-none ring-blue-600/20 focus:ring-4"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((p) => (
            <motion.div
              variants={fadeUp}
              key={p.title}
              className="group overflow-hidden rounded-3xl ring-1 ring-slate-200 shadow-sm"
            >
              <div className="relative">
                <img src={p.img} alt={p.title} className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div>
                    <div className="text-white font-bold drop-shadow">{p.title}</div>
                    <div className="mt-0.5 inline-flex rounded-full bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-slate-700 backdrop-blur">
                      {p.tag}
                    </div>
                  </div>
                  <button className="rounded-xl bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 shadow hover:bg-white">
                    مشاهده
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
      {/* Shop */}
      <section id="shop" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900">فروشگاه</h2>
          <button
            onClick={() => scrollToId("shop")}
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            مشاهده همه محصولات
          </button>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
          {PRODUCTS.map((p, i) => (
            <div
              key={i}
              className="min-w-[250px] rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 hover:shadow transition"
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-40 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/0 to-blue-400/10" />
              </div>
              <h3 className="mt-3 font-semibold text-slate-900">{p.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{p.desc}</p>
              <div className="mt-2 text-blue-700 font-bold">{p.price}</div>
              <button className="mt-3 inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                افزودن به سبد
              </button>
            </div>
          ))}
        </div>
      </section>


      {/* Testimonials */}
      <section id="testimonials" className="bg-gradient-to-b from-white to-blue-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900">مشتریان درباره ما</h2>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {TESTIMONIALS.map((t) => (
              <motion.div
                variants={fadeUp}
                key={t.name}
                className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
              >
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <div className="font-bold text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
                <p className="mt-4 text-slate-700 leading-7">“{t.quote}”</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">ارتباط با ما</h2>
            <p className="mt-3 text-slate-600">
              برای مشاوره رایگان فرم زیر را تکمیل کنید یا از طریق راه‌های ارتباطی زیر با ما در تماس باشید.
            </p>

            <div className="mt-6 space-y-3 text-sm text-slate-700">
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-blue-700" /> info@company.example</div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-blue-700" /> 021-12345678</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-blue-700" /> تهران، خیابان مثال، پلاک ۱</div>
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl ring-1 ring-slate-200 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?q=80&w=1600&auto=format&fit=crop"
                alt="Office map/placeholder"
                className="h-56 w-full object-cover"
              />
            </div>
          </div>

          <div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("پیام شما با موفقیت ارسال شد. ✅");
              }}
              className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
            >
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">نام و نام خانوادگی</label>
                  <input required className="w-full rounded-2xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-blue-600/20 focus:ring-4" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">ایمیل</label>
                  <input type="email" required className="w-full rounded-2xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-blue-600/20 focus:ring-4" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">موضوع</label>
                  <input className="w-full rounded-2xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-blue-600/20 focus:ring-4" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">پیام</label>
                  <textarea rows={5} required className="w-full rounded-2xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-blue-600/20 focus:ring-4" />
                </div>
                <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-blue-700">
                  ارسال پیام <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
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
      

      {/* Back to top */}
      <button
        onClick={() => scrollToId("hero")}
        className="fixed bottom-5 right-5 inline-flex items-center justify-center rounded-2xl bg-blue-600 p-3 text-white shadow-lg hover:bg-blue-700"
        aria-label="back to top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}
