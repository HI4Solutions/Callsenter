"use client";

// The browser's own print dialog, where the document can also be saved as a PDF.
export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line bg-surface px-4 font-semibold print:hidden"
    >
      {label}
    </button>
  );
}
