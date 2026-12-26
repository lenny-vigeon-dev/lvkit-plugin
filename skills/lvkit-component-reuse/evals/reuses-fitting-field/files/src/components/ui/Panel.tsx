/**
 * ---
 * component: Panel
 * category: container
 * description: Titled box that groups related content. Use to split a page into sections.
 * ---
 */
import type { ReactNode } from "react";

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
