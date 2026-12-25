import { SITE_NAME } from "@/lib/site-brand"

const compare = [
  ["料金", "月額2,200円（税込）", "387,200円", "20,350円", "91,850円"],
  ["無料体験", "14日間", "なし", "なし", "なし"],
  ["演習できる量", "無制限", "全49問", "模試1回", "28問・2クール"],
  ["使える端末", "Mac / Windows", "Windowsのみ", "Windowsのみ", "Windowsのみ"],
]

/** 料金ページでだけ足す行 */
const details = [["団体での利用", "可能", "独自システム", "独自システム", "独自システム"]]

/** 予備校との比較表。トップと料金ページで同じ数字を使う。 */
export function CompareTable({ full, className }: { full?: boolean; className?: string }) {
  const rows = full ? [...compare, ...details] : compare
  return (
    <div className={className}>
      <div className="overflow-x-auto rounded-2xl border bg-white" tabIndex={0} role="region" aria-label="料金比較表">
        <table className="w-full min-w-[40rem] border-collapse text-center text-sm sm:min-w-[46rem] sm:text-base">
          <thead>
            <tr>
              {["", SITE_NAME, "大手予備校A", "大手予備校B（模試）", "予備校B（答練）"].map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  className={`px-2 py-4 leading-snug sm:px-4 ${i === 0 ? "w-24 sm:w-32" : i === 1 ? "w-40 sm:w-60 bg-primary text-white" : "font-medium text-ink"}`}
                >
                  {i === 0 ? <span className="sr-only">項目</span> : i === 1 ? <>司法試験CBT<br />問題演習ビューワー</> : h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, ...cells], r) => (
              <tr key={label} className="border-t">
                <th scope="row" className="whitespace-nowrap py-4 pl-4 pr-2 text-left font-medium text-ink sm:pl-6">{label}</th>
                {cells.map((c, i) => (
                  <td key={i} className={`px-2 py-4 sm:px-4 ${i === 0 ? `bg-[#dcebf9] font-bold text-primary ${r === 0 ? "text-base sm:text-xl" : "text-base sm:text-lg"}` : ""}`}>
                    {c.split(/(?=（)/).map((x) => (
                      <span key={x} className="inline-block">{x}</span>
                    ))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-ink/75 md:hidden">表は横に動かせます。</p>
    </div>
  )
}
