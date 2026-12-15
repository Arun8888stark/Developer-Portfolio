"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { useContact } from "./ContactProvider";

type Props = {
  className?: string;
  variant?: "primary" | "ghost";
  onClick?: () => void;
  children?: ReactNode;
};

export function HireButton({ className, variant, onClick, children = "Hire me" }: Props) {
  const { open } = useContact();
  return (
    <Button
      variant={variant}
      className={className}
      onClick={() => {
        onClick?.();
        open();
      }}
    >
      {children}
    </Button>
  );
}