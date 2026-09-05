type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-mint-accent/25 bg-mint-accent/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-mint-accent ${className}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full bg-mint-accent" />
      </span>
      {children}
    </span>
  );
}
