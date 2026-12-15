export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
      {children}
    </li>
  );
}