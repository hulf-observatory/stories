// the house back arrow, drawn, never the typed character (same as BackArrow in site/src/components/ui/Arrow.jsx)
export default function BackArrow({ gap = 6 }) {
  return (
    <svg viewBox="0 0 12 12" width="0.8em" height="0.8em" aria-hidden="true" style={{ flex: 'none', marginRight: gap, verticalAlign: '-0.02em' }}>
      <path d="M10.5 6 H1.5 M5 2.5 L1.5 6 L5 9.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
