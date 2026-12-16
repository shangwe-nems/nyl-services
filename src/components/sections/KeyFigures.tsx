import { useEffect, useRef, useState } from "react";
import type { Figure } from "~/content/types";
import { Tx } from "../ui/Tx";

/**
 * Counts up to `value` when it scrolls into view. The prerendered HTML holds
 * the final number, so the figure is right without JavaScript and with
 * reduced motion; the count only starts below the fold.
 */
function Counter({ value }: { value: string }) {
  const target = Number.parseInt(value.replace(/\D/g, ""), 10);
  const suffix = value.replace(/^[\d\s\u202F]+/, "");
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (node === null || Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    setShown(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / 1200);
          setShown(Math.round(target * (1 - (1 - progress) ** 3)));
          if (progress < 1) requestAnimationFrame(tick);
          else setShown(null);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown === null ? value : `${shown}${suffix}`}
    </span>
  );
}

export function KeyFigures({
  figures,
  tone = "dark",
}: {
  figures: Figure[];
  tone?: "dark" | "light";
}) {
  const dark = tone === "dark";
  return (
    <dl
      className={`grid grid-cols-2 border-t lg:grid-cols-4 ${dark ? "border-white/15" : "border-stone-300"}`}
    >
      {figures.map((figure, index) => (
        <div
          key={figure.label}
          className={`reveal flex flex-col-reverse gap-2 py-8 pr-6 ${index % 2 === 1 ? "pl-6 lg:pl-8" : "lg:pl-8"} ${
            index === 0 ? "lg:!pl-0" : ""
          } ${index > 0 ? (dark ? "lg:border-l lg:border-white/15" : "lg:border-l lg:border-stone-300") : ""} ${
            index % 2 === 1 ? (dark ? "border-l border-white/15" : "border-l border-stone-300") : ""
          }`}
        >
          <dt className={`text-[0.9375rem] ${dark ? "text-navy-200" : "text-stone-600"}`}>
            <Tx>{figure.label}</Tx>
          </dt>
          <dd
            className={`font-display text-[clamp(2.75rem,2rem+3vw,4.5rem)] leading-none font-bold tracking-tight ${dark ? "text-white" : "text-navy-900"}`}
          >
            {/^\d/.test(figure.value) ? <Counter value={figure.value} /> : <Tx>{figure.value}</Tx>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
