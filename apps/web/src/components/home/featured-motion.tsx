"use client";
import { useEffect } from "react";
import { mountFeaturedPin } from "./featured-pin";
export function FeaturedMotion() {
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>("[data-featured-stage]");
    if (stage?.dataset.featuredMotion === "enabled")
      return mountFeaturedPin(stage);
  }, []);
  return null;
}
