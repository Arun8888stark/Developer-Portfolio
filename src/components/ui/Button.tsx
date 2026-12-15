import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost";

type Props = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & (
  | { href: string; onClick?: never; type?: never }
  | { href?: undefined; onClick?: () => void; type?: "button" | "submit" }
);

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink",
  ghost: "border border-line text-fg hover:border-accent",
};

export function Button(props: Props) {
  const { variant = "primary", className = "", children } = props;
  const cls = `${base} ${variants[variant]} ${className}`;

  if (props.href !== undefined) {
    const { href } = props;
    const internal = href.startsWith("/") || href.startsWith("#");
    return internal ? (
      <Link href={href} className={cls}>
        {children}
      </Link>
    ) : (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }

  return (
    <button type={props.type ?? "button"} onClick={props.onClick} className={cls}>
      {children}
    </button>
  );
}