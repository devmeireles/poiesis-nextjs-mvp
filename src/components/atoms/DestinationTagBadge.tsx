import type * as React from "react";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import type { DestinationTag } from "@/schemas/travel";

const intentToVariant: Record<DestinationTag["colorIntent"], BadgeProps["variant"]> = {
  primary: "default",
  accent: "accent",
  info: "info",
  success: "success",
  warning: "warning",
  secondary: "secondary",
  muted: "muted"
};

export interface DestinationTagBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tag: DestinationTag;
}

export function DestinationTagBadge({ tag, ...props }: DestinationTagBadgeProps) {
  return (
    <Badge variant={intentToVariant[tag.colorIntent]} {...props}>
      {tag.name}
    </Badge>
  );
}
