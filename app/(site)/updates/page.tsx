import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { Closing } from "@/components/section"
import { formatUpdateDate, updates } from "@/lib/updates"

export const metadata: Metadata = {
  title: "アップデート情報",
  description: "司法試験CBT問題演習ビューワーの更新履歴。問題の追加、機能の改善、不具合の修正をお知らせします。",
}

export default function UpdatesPage() {
  return (
    <div className="bg-white">
      <PageHeader title="アップデート情報">問題の追加、機能の改善、不具合の修正をお知らせします。</PageHeader>
      <ol className="mx-auto max-w-6xl divide-y px-5 py-8 sm:px-8 lg:py-12">
        {updates.map((u) => (
          <li key={u.version} className="grid gap-4 py-8 md:grid-cols-[14rem_1fr]">
            <div>
              <h2 className="text-2xl font-bold text-primary">{u.version}</h2>
              <time dateTime={u.date} className="mt-1 block text-sm">{formatUpdateDate(u.date)}</time>
            </div>
            <ul className="list-disc space-y-2 pl-5 leading-relaxed marker:text-primary">
              {u.changes.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <Closing lines={["最新の画面を、", "14日間試せます。"]} links={[{ href: "/features", label: "機能を見る" }]} />
    </div>
  )
}
