import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

export type StageImage = { src: string; alt: string; caption?: string };

const roundButton =
  "grid h-10 w-10 place-items-center rounded-full border border-border bg-background/90 text-foreground transition-colors hover:bg-background";

/** Image viewer used on project pages and in the certificate dialog: arrows, thumbnails, and zoom. */
export function ImageStage({ images, aspect }: { images: StageImage[]; aspect: string }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const image = images[index];

  useEffect(() => {
    if (!zoomed) return;
    // Runs before the dialog's own handler, so Escape only leaves the zoom.
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      setZoomed(false);
    };
    window.addEventListener("keydown", onKey, true);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = overflow;
    };
  }, [zoomed]);

  if (!image) return null;
  const step = (by: number) => setIndex((i) => (i + by + images.length) % images.length);

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl border border-border bg-muted">
        <button
          type="button"
          onClick={() => setZoomed(true)}
          aria-label="Zoom image"
          className={`group block w-full cursor-zoom-in ${aspect}`}
        >
          <img
            src={encodeURI(image.src)}
            alt={image.alt}
            className="h-full w-full object-contain"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-3 py-1.5 text-[13px] font-medium">
            <ZoomIn className="h-4 w-4" /> Zoom
          </span>
        </button>
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className={`absolute left-3 top-1/2 -translate-y-1/2 ${roundButton}`}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className={`absolute right-3 top-1/2 -translate-y-1/2 ${roundButton}`}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <>
          <div className="mt-3 flex items-center justify-between gap-4 text-sm text-muted-foreground">
            <span>{image.caption}</span>
            <span className="shrink-0 tabular-nums">
              {index + 1} / {images.length}
            </span>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto p-0.5">
            {images.map((item, i) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
                className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border bg-muted transition-opacity ${
                  i === index
                    ? "border-cyan ring-1 ring-cyan"
                    : "border-border opacity-60 hover:opacity-100"
                }`}
              >
                <img src={encodeURI(item.src)} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </>
      )}

      {zoomed && (
        // Fills the page, or only the dialog when shown in one (dialogs are transformed).
        <div className="fixed inset-0 z-50 overflow-auto bg-background">
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label="Exit zoom"
            className="block min-h-full w-full min-w-[900px] cursor-zoom-out"
          >
            <img src={encodeURI(image.src)} alt={image.alt} className="w-full" />
          </button>
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label="Exit zoom"
            className={`fixed right-4 top-4 ${roundButton}`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
