import type { Metadata } from "next"
import { ApplicationForm } from "@/components/application-form"
import { CodeMail, FormSheet, LaptopArt } from "@/components/illustrations"
import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = {
  title: "14日間無料体験のお申し込み",
  description: "司法試験CBT問題演習ビューワーの14日間無料体験のお申し込みフォームです。",
}

const steps = [
  { Art: FormSheet, t: "フォームを送る", d: "「お問い合わせ」の欄で「CBTのデモを申し込みたい」にチェックを入れてください。" },
  { Art: CodeMail, t: "招待コードを発行する", d: "自動返信のメールに、発行ページのURLと招待パスコードが載っています。発行ページで入力すると、招待コードが表示されます。" },
  { Art: LaptopArt, t: "登録して演習を始める", d: "招待コードを発行したときと同じメールアドレスで登録してください。MacかWindowsのパソコンで使えます。" },
]

export default function TrialPage() {
  return (
    <div className="bg-white">
      <PageHeader title="14日間無料体験のお申し込み" lines={["14日間無料体験の", "お申し込み"]}>フォームからお申し込みいただくと、招待コードの発行方法をメールでお送りします。</PageHeader>

      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-10 sm:px-8 md:grid-cols-[1fr_1.25fr] lg:gap-16 lg:py-14">
        <div className="md:sticky md:top-32">
          <h2 className="text-2xl font-bold text-ink">お申し込みの流れ</h2>
          <ol className="mt-6 space-y-6">
            {steps.map(({ Art, t, d }, i) => (
              <li key={t} className="flex items-start gap-4 lg:gap-6">
                <Art className="w-16 shrink-0 lg:w-24" />
                <div>
                  <h3 className="text-lg font-bold leading-snug text-ink">
                    <span className="block text-base text-primary">ステップ{i + 1}</span>
                    {t}
                  </h3>
                  <p className="mt-1.5 leading-relaxed">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 rounded-2xl bg-pale px-5 py-4 leading-relaxed">
            体験の後、自動で課金されることはありません。
          </p>
        </div>
        <ApplicationForm />
      </div>
    </div>
  )
}
