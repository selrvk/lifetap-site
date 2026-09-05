"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: 1 | 2 | 3 | 4;
  className?: string;
  as?: "div" | "span";
};

const delayClass: Record<number, string> = {
  1: "delay-1",
  2: "delay-2",
  3: "delay-3",
  4: "delay-4",
};

export default function Reveal({ children, delay, className = "", as = "div" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Comp = as;
  return (
    <Comp
      ref={ref as never}
      className={`reveal ${delay ? delayClass[delay] : ""} ${className}`}
    >
      {children}
    </Comp>
  );
}
