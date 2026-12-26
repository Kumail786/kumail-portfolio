/** The crash-test target, sized in pixels for generated icons and share images. */
export function mark(size: number, color = "#15171a") {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="17.5" fill="none" stroke={color} strokeWidth="3" />
      <path d="M20 20V3A17 17 0 0 1 37 20ZM20 20V37A17 17 0 0 1 3 20Z" fill={color} />
    </svg>
  );
}
