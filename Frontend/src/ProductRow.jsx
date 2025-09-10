import React, { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

function ProductRow({ title, items }) {
  const rowRef = useRef();

  const scroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="relative my-8">
      <h2 className="text-xl font-bold text-slate-900 mb-4">{title}</h2>

      {/* دکمه‌های چپ و راست */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white shadow p-2 hover:bg-slate-100"
      >
        <ArrowLeft className="h-5 w-5 text-slate-700" />
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white shadow p-2 hover:bg-slate-100"
      >
        <ArrowRight className="h-5 w-5 text-slate-700" />
      </button>

      {/* محصولات */}
      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide"
      >
        {items.map((p) => (
          <div
            key={p.id}
            className="min-w-[200px] rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-4 flex flex-col"
          >
            <img
              src={p.img}
              alt={p.title}
              className="h-32 w-full object-cover rounded-xl"
            />
            <div className="mt-3 font-semibold text-slate-900">{p.title}</div>
            <div className="text-sm text-slate-500">{p.price} تومان</div>
            <button className="mt-auto inline-flex items-center justify-center gap-1 rounded-xl bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700">
              افزودن به سبد
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductRow;
