"use client";

import { Drawer } from "vaul";
import { useRef, useEffect } from "react";

interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  /** When sheet opens, focus is moved here; when it closes, focus returns to triggerRef. */
  triggerRef?: React.RefObject<HTMLElement | null>;
}

export function BottomSheet({
  open,
  onOpenChange,
  title,
  description,
  children,
  triggerRef,
}: BottomSheetProps) {
  const previousActiveRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      previousActiveRef.current = document.activeElement as HTMLElement | null;
    } else if (previousActiveRef.current && triggerRef?.current) {
      triggerRef.current.focus();
      previousActiveRef.current = null;
    }
  }, [open, triggerRef]);

  return (
    <Drawer.Root
      open={open}
      onOpenChange={onOpenChange}
      direction="bottom"
      dismissible
      modal
    >
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40" />
        <Drawer.Content
          className="bg-[var(--card)] flex flex-col max-h-[90dvh] fixed bottom-0 left-0 right-0 outline-none rounded-t-2xl"
          aria-labelledby="bottom-sheet-title"
          aria-describedby={description ? "bottom-sheet-desc" : undefined}
        >
          <div className="p-4 flex justify-center">
            <Drawer.Handle className="w-10 h-1 rounded-full bg-[var(--border)]" />
          </div>
          <div id="bottom-sheet-title" className="sr-only">
            {title}
          </div>
          {description && (
            <div id="bottom-sheet-desc" className="sr-only">
              {description}
            </div>
          )}
          <div className="px-4 pb-6 pb-safe overflow-auto flex-1">
            {children}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
