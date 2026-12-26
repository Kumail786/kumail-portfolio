/** The quartered marker used on crash-test cars. */
export function Target({
  className = "",
  ring = "currentColor",
  quarter = "currentColor",
}: {
  className?: string;
  ring?: string;
  quarter?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="17.5" fill="none" stroke={ring} strokeWidth="3" />
      <path d="M20 20V3A17 17 0 0 1 37 20ZM20 20V37A17 17 0 0 1 3 20Z" fill={quarter} />
    </svg>
  );
}
