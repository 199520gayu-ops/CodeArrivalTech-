import * as React from "react";
import * as A from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
export const Accordion = A.Root;
export const AccordionItem = ({ className, ...p }: A.AccordionItemProps) => <A.Item className={cn("border-b", className)} {...p} />;
export const AccordionTrigger = ({ className, children, ...p }: A.AccordionTriggerProps) => (
  <A.Header className="flex">
    <A.Trigger className={cn("flex flex-1 items-center justify-between py-6 text-left text-lg font-semibold [&[data-state=open]>svg]:rotate-45", className)} {...p}>
      {children}<Plus className="h-5 w-5 shrink-0 text-brand transition-transform" />
    </A.Trigger>
  </A.Header>
);
export const AccordionContent = ({ className, children, ...p }: A.AccordionContentProps) => (
  <A.Content className="overflow-hidden text-muted-foreground" {...p}><div className={cn("pb-6 max-w-2xl", className)}>{children}</div></A.Content>
);
