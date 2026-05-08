/**
 * Shared container style — centred, max-width, responsive symmetric padding.
 * Uses clamp() for guaranteed padding at all viewport sizes, independent of Tailwind.
 */
export const containerStyle: React.CSSProperties = {
  maxWidth: "1200px",
  width: "100%",
  marginLeft: "auto",
  marginRight: "auto",
  paddingLeft: "clamp(24px, 6vw, 96px)",
  paddingRight: "clamp(24px, 6vw, 96px)",
};

/** Narrower container for text-heavy sections */
export const narrowContainerStyle: React.CSSProperties = {
  maxWidth: "900px",
  width: "100%",
  marginLeft: "auto",
  marginRight: "auto",
  paddingLeft: "clamp(24px, 6vw, 96px)",
  paddingRight: "clamp(24px, 6vw, 96px)",
};
