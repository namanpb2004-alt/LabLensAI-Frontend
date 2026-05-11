export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      {/* Magnifying Glass Outline */}
      <circle cx="45" cy="45" r="32" stroke="var(--primary)" strokeWidth="6" />
      <line x1="68" y1="68" x2="90" y2="90" stroke="var(--primary)" strokeWidth="8" strokeLinecap="round" />
      
      {/* Test Tube */}
      <path d="M 38 25 L 38 52 A 7 7 0 0 0 52 52 L 52 25" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M 33 25 L 57 25" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      
      {/* Liquid inside the tube */}
      <path d="M 40 42 L 40 52 A 5 5 0 0 0 50 52 L 50 42 Z" fill="var(--primary)" />
      
      {/* Bubbles */}
      <circle cx="48" cy="18" r="3" fill="#fff" />
      <circle cx="56" cy="12" r="2.5" fill="var(--primary)" />
      <circle cx="62" cy="20" r="4" fill="#fff" />
    </svg>
  );
}
