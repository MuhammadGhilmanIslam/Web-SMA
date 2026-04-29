"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";

const AnimatedCounter = ({ value, duration = 2 }: { value: number, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = value / (duration * 60); // 60fps
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
};

export default function StatsBanner() {
  const stats = [
    { label: "Jumlah Siswa", value: 1250, suffix: "+" },
    { label: "Guru Berpengalaman", value: 85, suffix: "" },
    { label: "Tahun Berdiri", value: 1995, suffix: "" },
    { label: "Prestasi Diraih", value: 320, suffix: "+" },
  ];

  return (
    <section className="bg-primary py-12 md:py-16 relative z-20 -mt-10 mx-4 md:mx-auto md:max-w-6xl rounded-2xl shadow-2xl">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x-0 md:divide-x divide-white/20">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">
                <AnimatedCounter value={stat.value} />
                {stat.suffix}
              </div>
              <div className="text-gray-300 font-medium tracking-wide uppercase text-xs md:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
