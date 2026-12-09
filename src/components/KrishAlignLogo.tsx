type KrishAlignLogoProps = {
  size?: number;
  className?: string;
};

export function KrishAlignLogo({ size = 32, className = "" }: KrishAlignLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="32" height="32" rx="4" fill="#103D2D" />
      <path
        d="M9 22C9 14.5 14.5 9 23 9C23 17.5 17.5 23 9 22Z"
        stroke="#81B83D"
        strokeWidth="2"
      />
      <path
        d="M9 22L20 12"
        stroke="#C5A367"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}