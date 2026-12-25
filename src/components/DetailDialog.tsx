import type { ReactNode } from "react";
import { X, type LucideIcon } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

/** Shared frame for the project and certificate pop-ups. */
export function DetailDialog({
  open,
  onClose,
  icon: Icon,
  label,
  width,
  children,
}: {
  open: boolean;
  onClose: () => void;
  icon: LucideIcon;
  label: string;
  width: string;
  children: ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent
        aria-describedby={undefined}
        className={`flex max-h-[92dvh] w-[calc(100%-1.5rem)] flex-col gap-0 overflow-hidden rounded-3xl border-border bg-[var(--surface-modal)] p-0 sm:rounded-3xl [&>button]:hidden ${width}`}
        onOpenAutoFocus={(event) => event.preventDefault()}
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border py-3 pl-6 pr-3 sm:pl-8">
          <span className="flex min-w-0 items-center gap-2 text-sm font-medium text-muted-foreground">
            <Icon className="h-4 w-4 shrink-0 text-cyan" />
            <span className="truncate">{label}</span>
          </span>
          <div className="shrink-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-foreground/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
      </DialogContent>
    </Dialog>
  );
}

export function ChipList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-foreground/[0.06] px-3 py-1 text-[13px] font-medium text-foreground/85"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
