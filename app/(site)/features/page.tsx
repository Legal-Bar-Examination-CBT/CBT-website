import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { Check, Highlighter, NotebookPen, PaintBucket, Pencil, Shapes, Timer, Type, ZoomIn } from "lucide-react"
import { PdfFolder, SavedAnswer, Scored } from "@/components/illustrations"
import { PageHeader } from "@/components/page-header"
import { Closing, Heading, More, Section } from "@/components/section"
import { headerFeatures } from "@/lib/site-navigation"

export const metadata: Metadata = {
  title: "機能",
  description: "司法試験CBT問題演習ビューワーの機能一覧。論文式演習、短答式演習、収録過去問、答案の保存と復習を、実際の画面で紹介します。",
}

/** 実際のアプリで確認できた機能だけを載せる。 */
const essay = [
  ["3つの画面を並べて起案", "問題・法文・答案を同時に表示。配置の入れ替えもできます。"],
  ["法文をすばやく引く", "条文番号で移動、目次やキーワードで検索。よく使う条文には付箋を付けられます。"],
  ["本番と同じ字数の答案欄", "1行30文字、1頁23行。行数と文字数も表示されます。"],
  ["答案の編集", "コピー、切り取り、貼り付け、元に戻す、検索、一括置換に対応しています。"],
  ["試験時間を決めて始める", "120分、180分のほか、自由な時間でも設定できます。"],
]

const mcq = [
  ["解答内容の一覧", "解答済みと未解答を、問題を見ながら確認できます。"],
  ["「後で見直す」の印", "迷った問題に印を付けて、後から戻れます。"],
  ["その場で採点", "解き終えたら「採点」を押すだけです。"],
  ["問題文への書き込み", "マーカーやペン、図形は短答式でも使えます。"],
]

const tools = [
  { Icon: Highlighter, t: "5色マーカー" },
  { Icon: Pencil, t: "ペン" },
  { Icon: Type, t: "文字入力" },
  { Icon: Shapes, t: "○△×の図形" },
  { Icon: NotebookPen, t: "メモ" },
  { Icon: PaintBucket, t: "配色・フィルタ" },
  { Icon: ZoomIn, t: "拡大・縮小" },
  { Icon: Timer, t: "残り時間" },
]

const basics = ["憲法", "行政法", "民法", "商法", "民事訴訟法", "刑法", "刑事訴訟法"]
/** 演習アプリの収録内容（frontend/src/data/examData.ts と、メニューの絞り込み）に合わせる。 */
const collections = [
  {
    exam: "司法試験",
    rows: [
      { kind: "論文式：基本7科目", subjects: basics },
      { kind: "論文式：選択科目", subjects: ["倒産法", "租税法", "経済法", "知的財産法", "労働法", "環境法", "国際関係法（公法系）", "国際関係法（私法系）"] },
      { kind: "短答式", subjects: ["憲法", "民法", "刑法"] },
    ],
  },
  {
    exam: "予備試験",
    rows: [
      { kind: "論文式", subjects: [...basics, "法律実務基礎（民事）", "法律実務基礎（刑事）", "一般教養"] },
      { kind: "短答式：平成25年から", subjects: ["憲法・行政法", "民法・商法・民事訴訟法", "刑法・刑事訴訟法", "一般教養"] },
    ],
  },
]

const review = [
  { Art: SavedAnswer, t: "答案を32件まで保存", d: "問題文への書き込みも一緒に保存。途中から再開でき、時間切れのときは自動で保存されます。" },
  { Art: PdfFolder, t: "Wordに出力", d: "30文字×23行の形式で書き出せます。添削に出すときや、印刷して見直すときに使えます。" },
  { Art: Scored, t: "短答式の復習リスト", d: "間違えた問題や気になる問題を入れておき、まとめて解き直せます。" },
]

function Points({ items }: { items: string[][] }) {
  return (
    <ul className="space-y-5">
      {items.map(([t, d]) => (
        <li key={t} className="flex gap-3">
          <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" strokeWidth={3} />
          <div>
            <h3 className="font-bold text-ink">{t}</h3>
            <p className="mt-1 leading-relaxed">{d}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

const Lead = ({ children }: { children: ReactNode }) => (
  <p className="mx-auto mt-4 max-w-2xl text-pretty leading-relaxed sm:text-center">{children}</p>
)

export default function FeaturesPage() {
  return (
    <div className="bg-white">
      <PageHeader title="機能">論文式も短答式も、本番さながらの画面で。解いた後の保存と復習までできます。</PageHeader>

      <nav aria-label="このページの内容" className="border-b">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-7 gap-y-1 px-5 py-3 sm:px-8">
          {headerFeatures.map((f) => (
            <li key={f.href}>
              <Link href={f.href} className="inline-flex min-h-11 items-center font-bold text-primary hover:underline">{f.title}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <Section id="ronbun">
        <Heading lines={["論文式演習"]} />
        <Lead>問題を読み、法文を引き、答案を書く。3つの作業を1つの画面で行います。</Lead>
        <Image src="/app/essay.jpg" alt="論文式の演習画面。左に問題、右上に法文、右下に答案" width={1280} height={800} sizes="(min-width: 1152px) 1088px, 100vw" className="mt-10 h-auto w-full rounded-lg border" />
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-14">
          <Points items={essay} />
          <div>
            <h3 className="font-bold text-ink">画面のツール</h3>
            <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border">
              {tools.map(({ Icon, t }) => (
                <li key={t} className="flex items-center gap-3 bg-white px-4 py-5 text-sm font-medium sm:text-base">
                  <Icon aria-hidden="true" className="size-6 shrink-0 text-primary" strokeWidth={1.75} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="tantou" className="bg-pale">
        <Heading lines={["短答式演習"]} />
        <Lead>1問ずつ解答し、一覧で抜けを確認。採点まで続けて行えます。</Lead>
        <div className="mt-10 grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <Image src="/app/mcq.jpg" alt="短答式の演習画面。右側に解答内容の一覧" width={1198} height={748} sizes="(min-width: 768px) 640px, 100vw" className="h-auto w-full rounded-lg border" />
          <Points items={mcq} />
        </div>
      </Section>

      <Section id="kakomon">
        <Heading lines={["収録過去問"]} />
        <Lead>平成23年から令和8年まで、16年分を収録しています。</Lead>
        <div className="mt-10 grid items-center gap-10 md:grid-cols-[1fr_1.3fr] md:gap-14">
          <Image src="/app/select.jpg" alt="過去問を選ぶ画面。試験時間、年度、科目を選んで開始する" width={560} height={675} sizes="(min-width: 768px) 420px, 100vw" className="mx-auto h-auto w-full max-w-sm rounded-lg border" />
          <dl className="space-y-8">
            {collections.map(({ exam, rows }) => (
              <div key={exam}>
                <dt className="font-bold text-ink">{exam}</dt>
                {rows.map(({ kind, subjects }) => (
                  <dd key={kind} className="mt-3">
                    <span className="block text-sm font-bold text-primary">{kind}</span>
                    <span className="mt-1.5 flex flex-wrap gap-2">
                      {subjects.map((s) => <span key={s} className="rounded-md bg-pale px-3 py-1.5 font-medium text-ink">{s}</span>)}
                    </span>
                  </dd>
                ))}
              </div>
            ))}
            <div>
              <dt className="font-bold text-ink">手元のPDFも使えます</dt>
              <dd className="mt-2 leading-relaxed">パソコンに保存した答練や自作の問題を読み込み、過去問と同じ画面で演習できます。</dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section id="review" className="bg-pale">
        <Heading lines={["保存と復習"]} />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {review.map(({ Art, t, d }) => (
            <li key={t} className="rounded-2xl bg-white p-7">
              <Art className="w-28" />
              <h3 className="mt-5 text-xl font-bold text-ink">{t}</h3>
              <p className="mt-2 leading-relaxed">{d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="ai">
        <div className="rounded-2xl border-2 border-dashed border-primary/40 p-8 text-center max-[359px]:p-6 sm:p-12">
          <p className="font-bold text-primary">準備中</p>
          <Heading lines={["AIノートテーキング"]} className="mt-2" />
          <Lead>現在はまだお使いいただけません。公開の際はアップデート情報に掲載します。</Lead>
          <More href="/updates" className="mt-7">アップデート情報</More>
        </div>
      </Section>

      <Closing lines={["実際の画面で、", "お試しください。"]} links={[{ href: "/guide", label: "使い方を見る" }]} />
    </div>
  )
}
