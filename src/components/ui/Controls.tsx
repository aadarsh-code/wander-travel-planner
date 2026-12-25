"use client";
import { useRef, useEffect, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Heart, X } from "lucide-react";
import { useWander } from "@/store/useWander";
import type { Destination } from "@/data/destinations";
export function Arrows({
  move,
  label = "slide",
}: {
  move: (dir: number) => void;
  label?: string;
}) {
  return (
    <div className="arrows">
      <button
        type="button"
        className="round"
        aria-label={"Previous " + label}
        onClick={() => move(-1)}
      >
        <ArrowLeft />
      </button>
      <button
        type="button"
        className="round"
        aria-label={"Next " + label}
        onClick={() => move(1)}
      >
        <ArrowRight />
      </button>
    </div>
  );
}
export function HeartButton({ d }: { d: Destination }) {
  const active = useWander((s) => s.saved.includes(d.slug));
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={(active ? "Remove " : "Save ") + d.name}
      className="round heart"
      onClick={() => useWander.getState().toggle(d.slug, d.name)}
    >
      <Heart fill={active ? "currentColor" : "none"} />
    </button>
  );
}
export function Modal({
  children,
  onClose,
  label,
  variant = "",
}: {
  children: ReactNode;
  onClose: () => void;
  label: string;
  variant?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={"modal " + variant}
      data-lenis-prevent
      aria-label={label}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-body">
        <button
          type="button"
          className="round close"
          aria-label="Close"
          onClick={onClose}
        >
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
