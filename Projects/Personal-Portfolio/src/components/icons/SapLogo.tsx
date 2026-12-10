export function SapLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="SAP Official Logo"
    >
      <rect width="100" height="50" rx="8" fill="#008FD3" />
      {/* S */}
      <path
        d="M26.2 34.5c-4.8 0-8.5-2.2-10.4-6.3l5.3-3.1c1.2 2.6 3 4.2 5.1 4.2 2.1 0 3.3-1.1 3.3-2.5 0-1.6-1.5-2.2-4.9-3.3-5.2-1.6-7.8-3.7-7.8-8.2 0-4.8 3.8-8.3 9.4-8.3 4.2 0 7.3 1.8 9.1 5.3l-5.1 3c-1-2-2.4-3.1-4-3.1-1.8 0-2.9 1-2.9 2.2 0 1.4 1.3 2 4.4 3 5.7 1.8 8.3 4 8.3 8.5 0 5.4-4.2 8.6-9.8 8.6z"
        fill="#FFFFFF"
      />
      {/* A */}
      <path
        d="M50 34.5l-2.4-5.6H39l-2.4 5.6h-7.1L40.2 7.5h7.2l10.7 27H50zm-7.6-11.2h5.6l-2.8-7.2-2.8 7.2z"
        fill="#FFFFFF"
      />
      {/* P */}
      <path
        d="M73.7 34.5V7.5h11.2c6.2 0 10.3 3.6 10.3 9.7 0 6.2-4.1 9.7-10.3 9.7H73.7v7.6h-7.2zm7.2-13.4h4c2.4 0 4.1-1.3 4.1-3.9 0-2.5-1.7-3.9-4.1-3.9h-4v7.8z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
