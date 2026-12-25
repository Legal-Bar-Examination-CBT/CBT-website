import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Calendar14, FormSheet, LaptopArt, PastExams, Study } from "@/components/illustrations"
import { SHOW_COLUMNS } from "@/lib/site-navigation"
import { VOICE_PATH } from "@/lib/voice-r8"

/** アプリのメニューと同じ2つの入口。色もアプリに合わせる。 */
const practice = [
  { t: "論文式演習", d: "法文と答案を並べて起案", href: "/features#ronbun", src: "/app/essay.jpg", color: "bg-primary" },
  { t: "短答式演習", d: "解いて、その場で採点する", href: "/features#tantou", src: "/app/mcq.jpg", color: "bg-[#1f6548]" },
]

const guides = [
  { Art: PastExams, t: "収録過去問", d: "16年分の年度と科目", href: "/features#kakomon" },
  { Art: LaptopArt, t: "使い方", d: "登録から採点まで", href: "/guide" },
  { Art: Calendar14, t: "料金比較", d: "月額2,200円（税込）", href: "/pricing" },
  SHOW_COLUMNS
    ? { Art: Study, t: "コラム", d: "CBT対策の読みもの", href: "/columns" }
    : { Art: FormSheet, t: "よくある質問", d: "登録・料金・解約など", href: "/faq" },
]

export const Passed = ({ className }: { className?: string }) => (
  <Image src="/lp-import/lp-010-8445_color.png" alt="" width={596} height={818} sizes="200px" className={className} />
)

/** 各ページへの入口 */
export function Entrance() {
  return (
    <section aria-label="ページの案内" className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Link href={VOICE_PATH} className="group relative mb-6 mt-4 flex items-center gap-4 rounded-2xl border-2 border-primary py-5 pl-[6.5rem] pr-5 text-ink lg:mb-8 sm:pl-48 sm:pr-8">
        <span aria-hidden="true" className="absolute bottom-0 left-3 w-20 overflow-hidden sm:left-10 sm:w-28">
          <Passed className="-mb-3 h-auto w-full sm:-mb-5" />
        </span>
        <span className="flex-1">
          <span className="block text-sm font-medium sm:text-base">
            <span className="inline-block">令和8年司法試験の</span>
            <span className="inline-block">合格者が出ました</span>
          </span>
          <span className="mt-1 block text-lg font-bold text-primary group-hover:underline sm:text-2xl">
            <span className="inline-block">合格者の声は</span>
            <span className="inline-block">こちら</span>
          </span>
        </span>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-white sm:size-12">
          <ArrowRight aria-hidden="true" className="size-5" />
        </span>
      </Link>
      <ul className="grid gap-4 md:grid-cols-2 lg:gap-6">
        {practice.map((p) => (
          <li key={p.t}>
            <Link href={p.href} className={`group flex h-full items-center overflow-hidden rounded-2xl text-white ${p.color}`}>
              <span className="flex-1 p-6 lg:p-8">
                <span className="block text-2xl font-bold lg:text-3xl">{p.t}</span>
                <span className="mt-2 block text-balance text-sm leading-relaxed lg:text-base">{p.d}</span>
                <span className="mt-5 flex size-10 items-center justify-center rounded-full border-2 border-white group-hover:bg-white group-hover:text-ink">
                  <ArrowRight aria-hidden="true" className="size-5" />
                </span>
              </span>
              <span aria-hidden="true" className="relative mt-6 min-h-40 w-[44%] self-stretch overflow-hidden rounded-tl-lg lg:min-h-52">
                <Image src={p.src} alt="" fill sizes="440px" className="object-cover object-left-top" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4 lg:mt-6 lg:gap-6">
        {guides.map(({ Art, t, d, href }) => (
          <li key={t}>
            <Link href={href} className="group flex h-full flex-col items-center gap-3 rounded-2xl bg-pale px-3 py-6 text-center">
              <Art className="w-20 lg:w-24" />
              <span>
                <span className="block text-lg font-bold text-primary group-hover:underline">{t}</span>
                <span className="mt-1 block text-sm">{d}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
