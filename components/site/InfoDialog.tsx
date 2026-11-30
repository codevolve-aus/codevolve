"use client";

import { useRef, type ReactNode } from "react";

/** A footer text button that opens a native modal dialog (privacy notice, data enquiries). */
export default function InfoDialog({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()}>
        {label}
      </button>
      <dialog ref={ref} aria-label={title}>
        <button
          type="button"
          className="dialog-close"
          aria-label={`Close ${title.toLowerCase()}`}
          onClick={() => ref.current?.close()}
        >
          ×
        </button>
        <h2>{title}</h2>
        {children}
      </dialog>
    </>
  );
}
