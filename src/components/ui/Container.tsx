import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

export function Container({ children, className = "" }: Props) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-[var(--gutter)] ${className}`}>
      {children}
    </div>
  );
}