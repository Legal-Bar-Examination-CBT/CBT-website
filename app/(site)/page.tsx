import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { Calendar14, CodeMail, FormSheet, LaptopArt, PastExams, PdfFolder, SavedAnswer, Scored, Study } from "@/components/illustrations"
import { CompareTable } from "@/components/compare-table"
import { Entrance, Passed } from "@/components/home/entrance"
import { Hero } from "@/components/home/hero"
import { QaList } from "@/components/qa-list"
import { Closing, Cta, Heading, More, Section } from "@/components/section"
import { getBlogList } from "@/lib/microcms"
import { SITE_NAME } from "@/lib/site-brand"
import { SHOW_COLUMNS } from "@/lib/site-navigation"
import { formatUpdateDate, updates } from "@/lib/updates"
import { VOICE_NAME, VOICE_PATH } from "@/lib/voice-r8"

const problems = [
  { t: "CBTに慣れる機会がない", d: "本番のような画面で練習できる場所が少ない。", src: "/lp-import/problem-cbt.png", w: 582, h: 656 },
  { t: "予備校は費用が高い", d: "CBTの練習のためだけに、高額な費用はかけにくい。", src: "/lp-import/problem-cost.png", w: 644, h: 762 },
  { t: "操作に不安がある", d: "当日に戸惑うと、答案を書く時間が減ってしまう。", src: "/lp-import/problem-anxiety.png", w: 556, h: 533 },
]

/** 法務省の体験版にもある操作だけを載せる。体験版にないものは originals へ。 */
const sameAsExam = [
  { t: "法文を引く", points: ["条文番号で検索", "目次から探す", "よく使う条文に付箋"], src: "/app/law.jpg", alt: "法文エリア。憲法21条に移動した状態" },
  { t: "答案を書く", points: ["1行30文字、1頁23行の答案欄", "コピー、切り取り、貼り付け", "元に戻す、やり直し"], src: "/app/answer.jpg", alt: "答案エリア。行番号付きの答案欄" },
  { t: "短答式を解く", points: ["解答内容の一覧", "「後で見直す」の印", "一覧で未解答を確認"], src: "/app/mcq.jpg", alt: "短答式の演習画面" },
]

const originals = [
  { Art: PastExams, t: ["過去問16年分を", "すぐ解ける"], d: "平成23年から令和8年まで。司法試験と予備試験に対応。" },
  { Art: SavedAnswer, t: ["書いた答案が", "残る"], d: "32件まで保存でき、Wordにも出力できる。" },
  { Art: Scored, t: ["短答式を", "その場で採点"], d: "間違えた問題は復習リストに入れて解き直せる。" },
  { Art: PdfFolder, t: ["手元の問題PDFも", "使える"], d: "答練や自作の問題も、同じ画面で演習できる。" },
  { Art: LaptopArt, t: ["Macでも", "使える"], d: "MacとWindowsの両方に対応。" },
]

const reasons = [
  {
    label: "独自開発", t: "自社で独自にシステム構築",
    d: "システム開発を自社内で完結させることでコストを最小化。受験生が本当に必要な機能だけを搭載し、論文・短答のCBTシステム、メモ機能、AI機能（準備中）など、使い勝手にこだわりました。",
    art: <Image src="/lp-import/lp-020-original.png" alt="" width={912} height={731} sizes="224px" className="h-auto w-56" />,
  },
  {
    label: "受験生視点", t: "受験生だったからこその設計",
    d: "製作者は元受験生。短答式・論文式を突破するために実際に必要だった機能を優先して搭載。教育機関の論理ではなく、受験生の論理で作られたサービスです。",
    art: <Study className="w-40" />,
  },
  {
    label: "安心トライアル", t: "購入前に14日間じっくり試せる",
    d: "14日間の無料トライアルで操作性と学習体験を十分に確認してから、ご継続いただけます。急かさない、押し付けない、それが私たちのスタイルです。",
    art: <Calendar14 className="w-36" />,
  },
]

const steps = [
  { Art: FormSheet, t: "フォームから申し込む" },
  { Art: CodeMail, t: "招待コードで登録する" },
  { Art: LaptopArt, t: "14日間、無料で演習する" },
]

const faqs = [
  ["予備試験にも対応していますか？", "はい。論文式・短答式ともに、司法試験と予備試験の過去問を収録しています。"],
  ["Macでも使えますか？", "はい。MacとWindowsの両方で使えます。"],
  ["いつでも解約できますか？", "はい。解約も再開も、いつでもできます。"],
]

export default async function HomePage() {
  // 見本の記事はトップに出さない
  const columns = (SHOW_COLUMNS ? await getBlogList() : []).filter((c) => !c.title.startsWith("（サンプル）")).slice(0, 3)

  return (
    <div className="bg-white">
      <Hero />

      <Entrance />

      {/* 困りごと */}
      <Section className="bg-pale">
        <Heading lines={["こんなことに", "困っていませんか？"]} />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {problems.map((p) => (
            <li key={p.t} className="flex flex-col overflow-hidden rounded-2xl bg-white px-6 pt-7">
              <h3 className="text-xl font-bold text-ink md:text-lg lg:text-xl">{p.t}</h3>
              <p className="mt-2 leading-relaxed">{p.d}</p>
              <Image src={p.src} alt="" width={p.w} height={p.h} sizes="200px" className="mx-auto mt-auto h-44 w-auto pt-6" />
            </li>
          ))}
        </ul>
      </Section>

      {/* 本番の形式そのまま */}
      <Section id="format">
        <Heading lines={["本番さながらの画面で、", "練習できる。"]} />
        <p className="mx-auto mt-6 max-w-3xl leading-loose lg:text-center">
          司法試験は令和8年からCBT方式に変わりました。{SITE_NAME}は、法務省が公開した体験版をもとに、本番の画面構成と操作を再現しています。
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {sameAsExam.map((f) => (
            <div key={f.t} className="overflow-hidden rounded-2xl border bg-white">
              <div className="relative aspect-[610/370] border-b">
                <Image src={f.src} alt={f.alt} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover object-left-top" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary">{f.t}</h3>
                <ul className="mt-4 space-y-2">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-2 leading-relaxed">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" strokeWidth={3} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-ink/75 lg:text-center">
          「司法試験等CBTシステム（体験版）」（法務省）をもとに作成。法務省が提供・公認するサービスではありません。
        </p>
        <p className="mt-8 text-center"><More href="/features">機能をくわしく見る</More></p>
      </Section>

      {/* 独自の実装 */}
      <Section className="bg-pale">
        <Heading lines={["さらに、練習のための", "機能を加えました。"]} />
        <ul className="mt-12 grid gap-8 lg:grid-cols-5 lg:gap-6">
          {originals.map(({ Art, t, d }) => (
            <li key={t[0]} className="flex items-center gap-5 lg:block lg:text-center">
              <Art className="w-24 shrink-0 lg:mx-auto lg:w-32" />
              <div>
                <h3 className="text-lg font-bold leading-snug text-ink lg:mt-5">
                  {t.map((x) => (
                    <span key={x} className="inline-block">{x}</span>
                  ))}
                </h3>
                <p className="mt-2 leading-relaxed lg:text-left lg:text-[0.9375rem]">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* 料金比較 */}
      <Section>
        <Heading lines={["月額2,200円（税込）で、", "使い放題。"]} />
        <CompareTable className="mt-10" />
        <p className="mt-8 text-center"><More href="/pricing">料金をくわしく見る</More></p>
      </Section>

      {/* 安さの理由 */}
      <Section className="bg-pale">
        <Heading lines={["なぜ安く", "提供できるのか"]} />
        <p className="mt-6 text-center leading-relaxed">
          <strong className="block text-lg text-primary sm:text-xl">
            <span className="inline-block">1点でも積み上げてほしい、</span>
            <span className="inline-block">その思いから。</span>
          </strong>
          <span className="mt-2 inline-block">開発費を最小限に抑え、手の届く価格を実現。</span>
        </p>
        <ol className="mx-auto mt-10 max-w-4xl divide-y divide-primary/20">
          {reasons.map((r, i) => (
            <li key={r.label} className="grid items-center gap-6 py-10 sm:grid-cols-[14rem_1fr] sm:gap-12">
              <div className="flex justify-center">{r.art}</div>
              <div>
                <p className="font-bold text-primary">
                  {String(i + 1).padStart(2, "0")} {r.label}
                </p>
                <h3 className="mt-2 text-xl font-bold text-ink sm:text-2xl">{r.t}</h3>
                <p className="mt-3 leading-loose">{r.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6 text-center">
          <Cta />
        </div>
      </Section>

      {/* 信用 */}
      <Section>
        <Heading lines={["令和8年司法試験の", "合格者が出ました。"]} />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Link href={VOICE_PATH} className="group flex flex-col items-center gap-6 rounded-2xl bg-pale p-8 sm:flex-row sm:p-10">
            <Passed className="h-auto w-32 shrink-0" />
            <span>
              <span className="block text-2xl font-bold text-primary group-hover:underline">合格者の声</span>
              <span className="mt-3 block leading-relaxed">初回受験、予備校なし。約半年間、原則毎日1起案を続けた{VOICE_NAME}様の体験記です。</span>
              <span className="mt-4 inline-flex items-center gap-2 font-bold text-primary">
                こちらから読む <ArrowRight aria-hidden="true" className="size-5" />
              </span>
            </span>
          </Link>
          <div className="flex flex-col items-center gap-6 rounded-2xl bg-pale p-8 sm:flex-row sm:p-10">
            <Image src="/lp-import/kansensei.png" alt="監修弁護士 関 智之" width={400} height={400} sizes="144px" className="size-36 shrink-0 rounded-full" />
            <div>
              <h3 className="text-2xl font-bold text-ink">
                <span className="block text-base font-medium">監修</span>弁護士 関 智之
              </h3>
              <p className="mt-1 text-sm">東京弁護士会所属（登録番号 63952）</p>
              <p className="mt-3 leading-relaxed">「司法試験で1点に泣いた経験から、本番同様の学習環境を作りました。」</p>
              <a href="https://nakanodori-law.jp/" className="mt-3 inline-block font-medium text-primary underline underline-offset-4">中野通り法律事務所</a>
            </div>
          </div>
        </div>
      </Section>

      {/* 始め方 */}
      <Section className="bg-pale">
        <Heading lines={["3ステップで", "始められます。"]} />
        <ol className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-3">
          {steps.map(({ Art, t }, i) => (
            <li key={t} className="flex items-center gap-5 md:block md:text-center">
              <Art className="w-24 shrink-0 md:mx-auto md:w-32" />
              <p className="md:mt-5">
                <span className="block font-bold text-primary">ステップ{i + 1}</span>
                <span className="mt-1 block text-lg font-bold text-ink">{t}</span>
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-center"><More href="/guide">使い方をくわしく見る</More></p>
      </Section>

      {/* アップデートとコラム */}
      <Section>
        <div className={SHOW_COLUMNS ? "grid gap-14 md:grid-cols-2 md:gap-12" : "mx-auto max-w-3xl"}>
          <div>
            <h2 className="text-2xl font-bold text-ink">アップデート</h2>
            <ul className="mt-5 divide-y border-y">
              {updates.slice(0, 4).map((u) => (
                <li key={u.version} className="py-4">
                  <p className="text-sm"><time dateTime={u.date}>{formatUpdateDate(u.date)}</time>　{u.version}</p>
                  <p className="mt-1 font-medium leading-relaxed">{u.changes[0]}</p>
                </li>
              ))}
            </ul>
            <More href="/updates" className="mt-6">アップデート一覧</More>
          </div>
          {SHOW_COLUMNS && <div>
            <h2 className="text-2xl font-bold text-ink">コラム</h2>
            <ul className="mt-5 divide-y border-y">
              {columns.length === 0 && <li className="py-4">記事を準備しています。</li>}
              {columns.map((c) => (
                <li key={c.id} className="py-4">
                  <Link href={`/columns/${c.id}`} className="group block">
                    <time dateTime={c.publishedAt} className="text-sm">
                      {new Date(c.publishedAt).toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Tokyo" })}
                    </time>
                    <span className="mt-1 block font-bold leading-relaxed text-primary group-hover:underline">{c.title}</span>
                    {c.description && <span className="mt-1 block text-sm leading-relaxed">{c.description}</span>}
                  </Link>
                </li>
              ))}
            </ul>
            <More href="/columns" className="mt-6">コラム一覧</More>
          </div>}
        </div>
      </Section>

      {/* よくある質問 */}
      <Section className="bg-pale">
        <Heading lines={["よくある質問"]} />
        <QaList items={faqs} className="mt-10" />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <More href="/faq">すべての質問を見る</More>
          <More href="/contact">お問い合わせ</More>
        </div>
      </Section>

      {/* 申し込み */}
      <Closing lines={["まずは14日間、", "無料で。"]} />
    </div>
  )
}
