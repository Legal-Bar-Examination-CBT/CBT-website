import type { Metadata } from "next"
import Link from "next/link"
import { Check } from "lucide-react"
import { CompareTable } from "@/components/compare-table"
import { Calendar14 } from "@/components/illustrations"
import { PageHeader } from "@/components/page-header"
import { QaList } from "@/components/qa-list"
import { Closing, Cta, Heading, More, Section } from "@/components/section"

export const metadata: Metadata = {
  title: "料金比較",
  description: "司法試験CBT問題演習ビューワーの料金。月額2,200円（税込）で論文式・短答式が使い放題。最初の14日間は無料です。",
}

const included = [
  "論文式過去問（平成23年〜令和8年）",
  "短答式過去問（平成23年〜令和8年。予備試験は平成25年から）",
  "本番さながらの演習画面",
  "問題文への書き込み",
  "法文の検索と付箋",
  "答案の保存（32件まで）",
  "Word形式での出力",
  "短答式の採点と復習リスト",
  "Mac / Windows対応",
  "いつでも解約可能",
]

const faqs = [
  ["14日間の無料体験の後は、自動で課金されますか？", "いいえ。続けてご利用になる場合は、購入手続きが必要です。手続きの際にお支払いいただき、以後は解約されるまで1か月ごとに自動で更新、請求します。"],
  ["解約や再開はいつでもできますか？", "はい、いつでもできます。解約後も、お支払い済みの期間の最終日までご利用いただけます。"],
  ["支払い方法は何がありますか？", "クレジットカード（Visa、Mastercard、American Express、JCB）に対応しています。請求は毎月自動で行われます。"],
  ["団体での利用はできますか？", "はい。CBTシステムをそのまま団体でも導入いただけます。団体に応じたカスタマイズも承りますので、ご相談ください。"],
]

export default function PricingPage() {
  return (
    <div className="bg-white">
      <PageHeader title="料金比較">プランは1つだけ。論文式も短答式も使い放題です。</PageHeader>

      <Section>
        <div className="grid overflow-hidden rounded-2xl border-2 border-primary md:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col items-center justify-center bg-pale px-6 py-10 text-center lg:px-10">
            <Calendar14 className="w-28" />
            <p className="mt-6 font-bold text-ink">月額</p>
            <p className="font-bold text-primary">
              <span className="text-6xl leading-none tabular-nums lg:text-7xl">2,200</span>
              <span className="ml-1 text-xl">円（税込）</span>
            </p>
            <Cta className="mt-7" />
            <p className="mt-4 text-sm leading-relaxed">お申し込み後、招待コードの発行方法をメールでお送りします。</p>
          </div>
          <div className="px-6 py-10 sm:px-10">
            <h2 className="text-2xl font-bold text-ink">すべて含まれます</h2>
            <ul className="mt-6 space-y-3.5">
              {included.map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm">
              <Link href="/legal" className="text-primary underline underline-offset-4">特定商取引法に基づく表記</Link>
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-pale">
        <Heading lines={["予備校との比較"]} />
        <CompareTable full className="mt-10" />
      </Section>

      <Section>
        <Heading lines={["料金についての", "よくある質問"]} />
        <QaList items={faqs} className="mt-10 border" />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <More href="/faq">すべての質問を見る</More>
          <More href="/contact">お問い合わせ</More>
        </div>
      </Section>

      <Closing lines={["本番さながらの画面を、", "手元のPCで。"]} links={[{ href: "/features", label: "機能を見る" }]} />
    </div>
  )
}
