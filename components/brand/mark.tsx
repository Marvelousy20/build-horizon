export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" fill="#142B3B" />
      <path fill="#F5F4EF" d="M5 8h10v14H5zM17 14h10v8H17z" />
      <path
        d="M4 23c4-6 6-2 9-5s5 2 7-4 5 1 8 0"
        fill="none"
        stroke="#D75A28"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Wordmark({ className = "text-[18px] leading-none" }: { className?: string }) {
  return (
    <span className={`tracking-tight ${className}`}>
      <span className="font-medium">Build</span>
      <span className="font-display text-[1.12em] italic">cashline</span>
    </span>
  );
}
