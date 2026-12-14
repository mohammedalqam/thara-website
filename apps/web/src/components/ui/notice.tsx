import type { ReactNode } from "react";
import { Icon } from "./icon";
export function Notice({
  tone = "info",
  title,
  children,
  live = false,
}: {
  tone?: "info" | "success" | "warning" | "error";
  title: string;
  children?: ReactNode;
  live?: boolean;
}) {
  return (
    <div
      className={`notice notice--${tone}`}
      role={live ? (tone === "error" ? "alert" : "status") : undefined}
    >
      <Icon name={tone === "success" ? "check" : "info"} />
      <div>
        <p className="notice-title">{title}</p>
        {children && <div className="notice-body">{children}</div>}
      </div>
    </div>
  );
}
