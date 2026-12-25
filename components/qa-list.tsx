import { cn } from "@/lib/utils"

/** 開いたまま見せる短い質問一覧。 */
export function QaList({ items, className }: { items: string[][]; className?: string }) {
  return (
    <dl className={cn("mx-auto max-w-3xl divide-y rounded-2xl bg-white px-6 sm:px-10", className)}>
      {items.map(([q, a]) => (
        <div key={q} className="py-6">
          <dt className="text-lg font-bold text-ink">{q}</dt>
          <dd className="mt-2 leading-relaxed">{a}</dd>
        </div>
      ))}
    </dl>
  )
}
