"use client";

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import type React from "react";
import { cn } from "@/lib/utils";

export function Collapsible({
  ...props
}: CollapsiblePrimitive.Root.Props): React.ReactElement {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

export function CollapsibleTrigger({
  className,
  ...props
}: CollapsiblePrimitive.Trigger.Props): React.ReactElement {
  return (
    <CollapsiblePrimitive.Trigger
      className={cn("cursor-pointer", className)}
      data-slot="collapsible-trigger"
      {...props}
    />
  );
}

export function CollapsiblePanel({
  className,
  ...props
}: CollapsiblePrimitive.Panel.Props): React.ReactElement {
  return (
    <CollapsiblePrimitive.Panel
      className={cn(
        "flow-root h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-350 ease-out-expo has-focus-visible:overflow-visible data-ending-style:h-0 data-ending-style:opacity-0 data-ending-style:duration-220 data-ending-style:ease-in-out data-starting-style:h-0 data-starting-style:opacity-0 motion-reduce:transition-[opacity]",
        className,
      )}
      data-slot="collapsible-panel"
      {...props}
    />
  );
}

export { CollapsiblePanel as CollapsibleContent, CollapsiblePrimitive };
