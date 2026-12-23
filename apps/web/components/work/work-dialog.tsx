"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

// The sheet positions and animates itself, so the dialog's centring and zoom have to be switched off for it.
const sheet =
  "data-[presentation=sheet]:max-w-none data-[presentation=sheet]:translate-none data-[presentation=sheet]:animate-none data-[presentation=sheet]:rounded-b-none";

/** A role over the home page: a dialog on a computer, and a sheet to swipe away on a phone. */
export function WorkDialog({ title, children }: { title: string; children: ReactNode }) {
  const router = useRouter();
  const [open, setOpen] = useState(true);
  return (
    <Dialog
      presentation="auto"
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={(isOpen) => {
        // The overlay has an address of its own. Leave it only once the closing animation is done.
        if (!isOpen) router.back();
      }}
    >
      <DialogContent className={cn("block max-h-[calc(100dvh-4rem)] overflow-hidden p-0 sm:max-w-180", sheet)}>
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <div className="max-h-[inherit] overflow-y-auto overscroll-contain px-6 pt-5 pb-9 sm:px-8">{children}</div>
      </DialogContent>
    </Dialog>
  );
}
