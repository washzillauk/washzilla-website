"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

// Hides scheduled posts until their date (UK time). Runs in the browser so service pages stay fully static.
const subscribe = () => () => {};
const ukToday = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());
const prerenderDate = () => "2027-01-01";

export default function GuideList({ items }: { items: { slug: string; title: string; date: string }[] }) {
  const today = useSyncExternalStore(subscribe, ukToday, prerenderDate);
  return (
    <ul className="mt-4 space-y-2">
      {items.filter((p) => p.date <= today).map((p) => <li key={p.slug}><Link className="underline" href={`/blog/${p.slug}`}>{p.title}</Link></li>)}
    </ul>
  );
}
