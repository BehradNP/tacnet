import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const sliderImages = [
  "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop"
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % sliderImages.length),
      4000
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto mt-6 relative overflow-hidden rounded-2xl shadow-lg w-full max-w-[1110px] aspect-[1110/454]">
      <AnimatePresence>
        <motion.img
          key={index}
          src={sliderImages[index]}
          alt={`slide-${index}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* نقاط پایین اسلایدر */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {sliderImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 w-2 rounded-full ${i === index ? "bg-blue-600" : "bg-white/70"}`}
          />
        ))}
      </div>
    </div>
  );
}
