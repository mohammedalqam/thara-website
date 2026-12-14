import type { ButtonHTMLAttributes, Ref } from "react";
import { Icon } from "./icon";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "text";
  loading?: boolean;
  arrow?: boolean;
  compact?: boolean;
  ref?: Ref<HTMLButtonElement>;
};
export function Button({
  variant = "primary",
  loading = false,
  arrow = false,
  compact = false,
  className = "",
  children,
  disabled,
  ...props
}: Props) {
  return (
    <button
      type="button"
      className={`button button--${variant}${compact ? " button--compact" : ""} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      <span>{children}</span>
      {arrow && <Icon name="arrow" />}
      {loading && <span className="loading-mark" aria-hidden="true" />}
    </button>
  );
}
