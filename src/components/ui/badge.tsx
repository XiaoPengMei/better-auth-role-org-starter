import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "positive";
};

export function Badge({ tone = "neutral", className, ...rest }: BadgeProps) {
  return <span className={cn("ui-badge", `ui-badge--${tone}`, className)} {...rest} />;
}
