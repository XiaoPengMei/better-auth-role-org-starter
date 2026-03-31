import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...rest }: CardProps) {
  return <section className={cn("ui-card", className)} {...rest} />;
}

export function CardHeader({ className, ...rest }: CardProps) {
  return <header className={cn("ui-card__header", className)} {...rest} />;
}

export function CardTitle({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLHeadingElement> & { children: ReactNode }) {
  return (
    <h2 className={cn("ui-card__title", className)} {...rest}>
      {children}
    </h2>
  );
}

export function CardDescription({ className, ...rest }: CardProps) {
  return <p className={cn("ui-card__description", className)} {...rest} />;
}

export function CardBody({ className, ...rest }: CardProps) {
  return <div className={cn("ui-card__body", className)} {...rest} />;
}
