"use client";
import { useId, useState, type ReactNode } from "react";
import { Icon } from "./icon";
export function Accordion({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className="accordion">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {title}
          <Icon name="plus" />
        </button>
      </h3>
      <div id={id} hidden={!open} className="accordion-body">
        {children}
      </div>
    </div>
  );
}
