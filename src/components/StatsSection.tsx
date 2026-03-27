import { useEffect, useRef, useState } from "react";

interface CounterProps {
  end: number;
  suffix?: string;
  label: string;
  duration?: number;
}

const Counter = ({ end, suffix = "", label, duration = 2000 }: CounterProps) => {
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-display font-bold text-gold">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-sm md:text-base text-primary-foreground/80 font-sans">
        {label}
      </div>
    </div>
  );
};

const StatsSection = () => {
  const stats = [
    { end: 10, suffix: "+", label: "Years of Impact" },
    { end: 5000, suffix: "+", label: "Lives Touched" },
    { end: 50, suffix: "+", label: "Community Projects" },
    { end: 12, suffix: "", label: "Partner Organizations" },
  ];

  return (
    <section className="bg-green-dark py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <Counter key={i} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
