import { useEffect, useRef, useState } from "react";
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
} from "pdfjs-dist";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import {
  X,
  Download,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
} from "lucide-react";
GlobalWorkerOptions.workerSrc = worker;
export default function Viewer({
  title,
  file,
  close,
}: {
  title: string;
  file: string;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    canvas = useRef<HTMLCanvasElement>(null);
  const [pdf, set] = useState<PDFDocumentProxy>(),
    [page, jump] = useState(1),
    [zoom, scale] = useState(1),
    [error, fail] = useState(false);
  useEffect(() => {
    dialog.current!.showModal();
    const task = getDocument(file);
    task.promise.then(set).catch(() => fail(true));
    return () => {
      void task.destroy();
    };
  }, [file]);
  useEffect(() => {
    if (!pdf) return;
    let cancelled = false,
      stop = () => {};
    pdf
      .getPage(page)
      .then((p) => {
        if (cancelled) return;
        const el = canvas.current!;
        const viewport = p.getViewport({
          scale: 2100 / p.getViewport({ scale: 1 }).width,
        });
        el.width = viewport.width;
        el.height = viewport.height;
        el.parentElement!.scrollTo(0, 0);
        const render = p.render({ canvas: el, viewport });
        stop = () => render.cancel();
        return render.promise;
      })
      .catch(() => {
        if (!cancelled) fail(true);
      });
    return () => {
      cancelled = true;
      stop();
    };
  }, [pdf, page]);
  return (
    <dialog
      aria-label={title}
      ref={dialog}
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
    >
      <div className="flex flex-col h-full">
        <div className="bar">
          <b className="mr-auto truncate">{title}</b>
          <a href={file} download aria-label="Download PDF">
            <Download />
          </a>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <div className="overflow-auto bg-stone-200 flex-1 p-2">
          {error ? (
            <a href={file}>Open PDF directly</a>
          ) : pdf ? (
            <canvas
              className="mx-auto max-w-none"
              style={{ width: zoom * 100 + "%" }}
              ref={canvas}
            />
          ) : (
            "Loading…"
          )}
        </div>
        {pdf && (
          <div className="bar">
            <button
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => jump(page - 1)}
            >
              <ChevronLeft />
            </button>
            <form
              key={page}
              onSubmit={(e) => {
                e.preventDefault();
                jump(Number(new FormData(e.currentTarget).get("page")));
              }}
            >
              <input
                aria-label="Page number"
                name="page"
                type="number"
                min="1"
                max={pdf.numPages}
                required
                defaultValue={page}
                className="border rounded w-11 text-center"
              />{" "}
              / {pdf.numPages}
            </form>
            <button
              aria-label="Next page"
              disabled={page === pdf.numPages}
              onClick={() => jump(page + 1)}
            >
              <ChevronRight />
            </button>
            <button
              aria-label="Zoom out"
              disabled={zoom <= 0.5}
              onClick={() => scale(zoom - 0.25)}
            >
              <Minus />
            </button>
            <button
              aria-label="Zoom in"
              disabled={zoom >= 3}
              onClick={() => scale(zoom + 0.25)}
            >
              <Plus />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
