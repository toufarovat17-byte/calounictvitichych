type Props = {
  label?: string;
  ratio?: "square" | "portrait" | "landscape" | "wide";
  className?: string;
};

const ratios = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/10]",
};

export function Placeholder({ label = "Fotografie", ratio = "landscape", className = "" }: Props) {
  return (
    <div
      className={`relative overflow-hidden rounded-sm border border-border bg-secondary ${ratios[ratio]} ${className}`}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent 0 14px, oklch(0.88 0.018 75) 14px 15px)",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
        <svg viewBox="0 0 40 40" className="h-7 w-7 text-muted-foreground/70 mb-3" fill="none" stroke="currentColor" strokeWidth="1.25">
          <rect x="5" y="8" width="30" height="24" rx="1.5" />
          <circle cx="14" cy="17" r="2.5" />
          <path d="m5 28 9-9 7 7 5-4 9 8" />
        </svg>
        <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {label}
        </div>
      </div>
    </div>
  );
}
