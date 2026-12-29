"use client";
import type { ReactNode } from "react";

export const serviceOptions = [
  "Website Refresh",
  "Business Website Redesign",
  "Custom Business Systems",
  "Website Care",
] as const;
export type ServiceOption = typeof serviceOptions[number];

export default function ServiceSelectLink({ service, children }: { service: ServiceOption; children: ReactNode }) {
  return <a className="service-link" href="#brief" onClick={() => window.dispatchEvent(new CustomEvent("astro:service", {detail: service}))}>{children}</a>;
}
