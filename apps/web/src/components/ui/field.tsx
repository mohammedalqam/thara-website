import { useId, type InputHTMLAttributes, type ReactNode } from "react";
type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: ReactNode;
  error?: string;
  success?: string;
};
export function Field({
  label,
  hint,
  error,
  success,
  id: suppliedId,
  className = "",
  ...props
}: Props) {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  const described = [
    hint ? `${id}-hint` : "",
    error ? `${id}-error` : "",
    success ? `${id}-success` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={described || undefined}
        {...props}
      />
      {hint && (
        <span id={`${id}-hint`} className="field-hint">
          {hint}
        </span>
      )}
      {error && (
        <span id={`${id}-error`} className="field-error">
          خطأ: {error}
        </span>
      )}
      {success && (
        <span id={`${id}-success`} className="field-success">
          صحيح: {success}
        </span>
      )}
    </div>
  );
}
