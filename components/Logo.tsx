import { InkDots } from "@/components/Print";

/** Wordmark: ink-dot mark + "Vishal Offset". Rendered as live text so it never clips. */
export default function Logo({ tone = "ink", size = "md" }: { tone?: "ink" | "paper"; size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className="inline-flex items-center gap-2.5">
      <InkDots size={lg ? 34 : 26} blend={tone === "ink" ? "multiply" : "screen"} />
      <span
        className={`font-display font-extrabold tracking-[-0.03em] leading-none whitespace-nowrap ${
          lg ? "text-2xl" : "text-[1.15rem]"
        } ${tone === "ink" ? "text-ink" : "text-paper"}`}
      >
        Vishal Offset
      </span>
    </span>
  );
}
