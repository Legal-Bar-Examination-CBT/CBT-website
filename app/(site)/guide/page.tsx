import type { Metadata } from "next"
import Image from "next/image"
import type { ReactNode } from "react"
import { Highlighter, Layers, StickyNote, Timer } from "lucide-react"
import { CodeMail, FormSheet, LaptopArt, SavedAnswer } from "@/components/illustrations"
import { PageHeader } from "@/components/page-header"
import { Closing, Cta, Heading, Section } from "@/components/section"

export const metadata: Metadata = {
  title: "使い方",
  description: "司法試験CBT問題演習ビューワーの使い方。無料体験の申し込みから、論文式・短答式の演習、保存と採点までを順に説明します。",
}

const start = [
  { Art: FormSheet, t: "招待コードを発行する", d: "無料体験のフォームからお申し込みいただくと、発行ページのURLと招待パスコードが自動返信のメールで届きます。発行ページで入力すると、招待コードが表示されます。" },
  { Art: CodeMail, t: "アカウントを登録する", d: "ログイン画面の「新規登録」で、メールアドレス、パスワード、招待コードを入力します。メールアドレスは、招待コードを発行したときと同じものを使ってください。利用規約とプライバシーポリシーへの同意が必要です。" },
  { Art: LaptopArt, t: "演習を選ぶ", d: "ログインするとメニュー画面が開きます。「論文式」か「短答式」を選んで始めます。" },
]

const essay: { t: string; d: string; art: ReactNode }[] = [
  {
    t: "過去問を選ぶ",
    d: "試験時間を決め、司法試験か予備試験か、年度、科目を選びます。手元の問題PDFを読み込んで始めることもできます。",
    art: <Image src="/app/select.jpg" alt="過去問を選ぶ画面。試験の種類、年度、科目を選ぶ" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover object-bottom" />,
  },
  {
    t: "問題を読む",
    d: "問題エリアに問題文が表示されます。拡大・縮小、ページ送りのほか、ペンやマーカーで書き込めます。",
    // 1280×800 の画面のうち、問題エリア（左上 50,92 から幅610）だけを見せる
    art: <Image src="/app/essay.jpg" alt="問題エリア。マーカーを引いた問題文" width={1280} height={800} sizes="1180px" className="absolute left-[-8.2%] top-[-24.9%] h-auto w-[209.8%] max-w-none" />,
  },
  {
    t: "法文を引く",
    d: "法文エリアで条文を参照します。条文番号、目次、キーワードから探せます。よく使う条文には付箋を付けられます。",
    art: <Image src="/app/law.jpg" alt="法文エリア。憲法21条に移動した状態" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover object-left-top" />,
  },
  {
    t: "答案を書く",
    d: "答案エリアに入力します。1行30文字、1頁23行で、行数と文字数も表示されます。",
    art: <Image src="/app/answer.jpg" alt="答案エリア。行番号付きの答案欄" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover object-left-top" />,
  },
  {
    t: "保存して、Wordに出力する",
    d: "答案は32件まで保存でき、後から続きを書けます。Word形式での出力にも対応しています。",
    art: <span className="flex h-full items-center justify-center bg-white"><SavedAnswer className="w-36 sm:w-44" /></span>,
  },
]

const mcq = [
  { t: "過去問を選ぶ", d: "短答式のメニューから、科目と年度を選んで始めます。" },
  { t: "問題を解く", d: "問題を読んで選択肢を選びます。迷った問題には「後で見直す」の印を付けておくと、後から戻れます。" },
  { t: "採点する", d: "解き終えたら「採点」を押します。間違えた問題は復習リストに入れて、解き直せます。" },
]

const tips = [
  { Icon: Highlighter, t: "問題文に書き込む", d: "重要な事実にマーカーを引いたり、メモを書き込んだりして、考えた跡を残しましょう。" },
  { Icon: StickyNote, t: "メモで答案構成をする", d: "書き始める前に、メモ欄で答案の骨組みを作れます。" },
  { Icon: Timer, t: "時間を計って書く", d: "試験時間を設定して、本番と同じ時間配分で書き切る練習をしましょう。" },
  { Icon: Layers, t: "保存枠を使い分ける", d: "保存枠は32件。同じ問題を解き直したり、途中で別の科目に移ったりできます。" },
]

const Step = ({ n }: { n: number }) => <span className="block font-bold text-primary">ステップ{n}</span>

export default function GuidePage() {
  return (
    <div className="bg-white">
      <PageHeader title="使い方">無料体験の申し込みから演習、採点までの流れを順に説明します。</PageHeader>

      <Section>
        <Heading lines={["始め方"]} />
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {start.map(({ Art, t, d }, i) => (
            <li key={t} className="flex items-start gap-5 max-[359px]:gap-4 md:block">
              <Art className="w-24 shrink-0 max-[359px]:w-20 md:mx-auto md:w-32" />
              <div className="md:mt-6">
                <h3 className="text-xl font-bold leading-snug text-ink max-[359px]:text-lg md:text-center md:text-lg lg:text-xl">
                  <span className="text-base"><Step n={i + 1} /></span>
                  {t}
                </h3>
                <p className="mt-3 leading-relaxed">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-center"><Cta /></p>
      </Section>

      <Section className="bg-pale">
        <Heading lines={["論文式の使い方"]} />
        <ol className="mt-12 space-y-12 md:space-y-10">
          {essay.map((s, i) => (
            <li key={s.t} className="grid items-center gap-5 md:grid-cols-[1fr_1.25fr] md:gap-12">
              <div>
                <h3 className="text-xl font-bold leading-snug text-ink sm:text-2xl">
                  <span className="text-base"><Step n={i + 1} /></span>
                  {s.t}
                </h3>
                <p className="mt-3 leading-relaxed">{s.d}</p>
              </div>
              <div className="relative aspect-[610/370] overflow-hidden rounded-xl border bg-white">{s.art}</div>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <Heading lines={["短答式の使い方"]} />
        <div className="mt-12 grid items-center gap-10 md:grid-cols-[1.25fr_1fr] md:gap-12">
          <Image src="/app/mcq.jpg" alt="短答式の演習画面。右側に解答内容の一覧" width={1198} height={748} sizes="(min-width: 768px) 600px, 100vw" className="h-auto w-full rounded-xl border" />
          <ol className="space-y-7">
            {mcq.map((s, i) => (
              <li key={s.t}>
                <h3 className="text-xl font-bold leading-snug text-ink">
                  <span className="text-base"><Step n={i + 1} /></span>
                  {s.t}
                </h3>
                <p className="mt-2 leading-relaxed">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section className="bg-pale">
        <Heading lines={["練習のコツ"]} />
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:gap-6">
          {tips.map(({ Icon, t, d }) => (
            <li key={t} className="flex gap-5 rounded-2xl bg-white p-6 max-[359px]:gap-4 sm:p-7">
              <Icon aria-hidden="true" className="mt-0.5 size-8 shrink-0 text-primary" strokeWidth={1.75} />
              <div>
                <h3 className="text-xl font-bold text-ink max-[359px]:text-lg">{t}</h3>
                <p className="mt-2 leading-relaxed">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:gap-12 sm:text-left">
          <LaptopArt className="w-36 shrink-0 sm:w-44" />
          <div>
            <h2 className="text-2xl font-bold leading-snug text-ink sm:text-3xl">
              <span className="inline-block">Windowsでも、</span>
              <span className="inline-block">Macでも。</span>
            </h2>
            <p className="mt-3 leading-relaxed">普段お使いのパソコンで、本番と同じ形式の練習ができます。</p>
          </div>
        </div>
      </Section>

      <Closing lines={["まずは14日間、", "無料で。"]} links={[{ href: "/faq", label: "よくある質問を見る" }]} />
    </div>
  )
}
