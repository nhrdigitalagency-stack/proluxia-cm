interface QuintessentiallyMarkProps {
  className?: string;
  color?: string;
}

export function QuintessentiallyMark({
  className = 'w-10 h-10',
  color = '#F2F2F2',
}: QuintessentiallyMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="26" stroke={color} strokeWidth="2.2" />
      <circle cx="32" cy="32" r="18.5" stroke={color} strokeWidth="1.5" />
      <path
        d="M36.5 36.5L53 53"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path
        d="M32 6V13.5M32 50.5V58M6 32H13.5M50.5 32H58"
        stroke={color}
        strokeWidth="1.4"
      />
    </svg>
  );
}
