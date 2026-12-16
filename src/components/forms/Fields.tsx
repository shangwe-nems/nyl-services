import { AlertCircle } from "lucide-react";
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { forwardRef, useId } from "react";

const control =
  "w-full rounded-md border bg-white px-3.5 text-[1rem] text-ink transition-colors duration-150 placeholder:text-stone-600/70 hover:border-navy-300 focus:border-brand-600 aria-[invalid=true]:border-danger-700";

interface FieldShellProps {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: (ids: { id: string; describedBy?: string }) => ReactNode;
  className?: string;
}

/** Label, control, hint and error, wired with aria-describedby. */
export function Field({ label, required, hint, error, children, className = "" }: FieldShellProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-[0.9375rem] font-semibold text-navy-900">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-brand-700">
            *
          </span>
        )}
      </label>
      {hint && (
        <p id={hintId} className="text-[0.8125rem] text-stone-600">
          {hint}
        </p>
      )}
      {children({ id, describedBy })}
      {error && (
        <p
          id={errorId}
          className="flex items-center gap-1.5 text-[0.875rem] font-medium text-danger-700"
        >
          <AlertCircle aria-hidden="true" className="size-4 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input(props, ref) {
    return (
      <input
        ref={ref}
        {...props}
        className={`${control} h-12 border-stone-300 ${props.className ?? ""}`}
      />
    );
  },
);

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(function Textarea(props, ref) {
  return (
    <textarea
      ref={ref}
      rows={6}
      {...props}
      className={`${control} border-stone-300 py-3 ${props.className ?? ""}`}
    />
  );
});

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  function Select(props, ref) {
    return (
      <select
        ref={ref}
        {...props}
        className={`${control} h-12 border-stone-300 ${props.className ?? ""}`}
      />
    );
  },
);

/** Hidden honeypot field: off-screen, skipped by keyboard and screen readers. */
export const Honeypot = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Honeypot(props, ref) {
    return (
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Site web
          <input ref={ref} type="text" tabIndex={-1} autoComplete="off" {...props} />
        </label>
      </div>
    );
  },
);

export function FormAlert({ tone, children }: { tone: "error" | "info"; children: ReactNode }) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-md border px-4 py-3 text-[0.9375rem] ${
        tone === "error"
          ? "border-danger-700/40 bg-danger-50 text-danger-900"
          : "border-navy-200 bg-navy-50 text-navy-900"
      }`}
    >
      {children}
    </div>
  );
}
