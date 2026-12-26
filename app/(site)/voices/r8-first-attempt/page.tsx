import type { Metadata } from "next"
import Image from "next/image"
import { LaptopArt, Scored, Study } from "@/components/illustrations"
import { VoiceDisclaimer } from "@/components/voices/voice-disclaimer"
import { Closing, Heading, Section } from "@/components/section"
import { VOICE_NAME, voiceSections } from "@/lib/voice-r8"

const title = "令和8年司法試験 合格者の声"
const description =
  "令和8年司法試験に初回受験で合格したH・S様の体験記。予備校に通わず、約半年間、原則毎日1起案のCBT演習を続けた方法と、本番で感じたことを紹介します。"

export const metadata: Metadata = {
  title,
  description,
}

const profile = [
  ["結果", "令和8年司法試験 合格"],
  ["受験回数", "初回受験"],
  ["学習環境", "法科大学院と自主学習（予備校なし）"],
  ["利用期間", "試験前の約半年間"],
]

/** 体験記（lib/voice-r8.ts）からの抜き出し。言い換えないこと。 */
const story = [
  { Art: Study, t: "使う前", q: "実際の司法試験に近い環境で過去問演習を繰り返す方法はないかと悩んでいました。" },
  { Art: LaptopArt, t: "使い方", q: "司法試験の約半年前から本サービスを利用し、原則として毎日1日1起案を継続しました。" },
  { Art: Scored, t: "続けた結果", q: "次第に画面操作を過度に意識することなく、問題の検討や答案の内容に集中できるようになりました。" },
]

export default function VoicePage() {
  return (
    <article className="bg-white">
      <header className="bg-pale">
        <div className="mx-auto grid max-w-6xl items-end gap-x-12 px-5 pt-12 sm:px-8 lg:grid-cols-[1fr_17rem] lg:pt-16">
          <div className="pb-8 lg:pb-16">
            <h1 className="text-lg font-bold text-primary sm:text-xl">{title}</h1>
            <blockquote className="mt-5 text-2xl font-bold leading-relaxed text-ink sm:text-4xl sm:leading-relaxed">
              「実際の司法試験でも、CBT方式そのものに対して過度な不安を感じることなく、問題を解くことに集中できました。」
            </blockquote>
          </div>
          <Image src="/lp-import/lp-010-8445_color.png" alt="" width={596} height={818} sizes="272px" priority className="mx-auto h-auto w-44 lg:w-full" />
        </div>
      </header>
      <div className="bg-hero text-white">
        <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-5 px-5 py-7 sm:px-8 md:grid-cols-[auto_1fr] md:items-center">
          <p className="whitespace-nowrap border-b border-white/40 pb-4 text-3xl font-bold md:border-b-0 md:border-r md:py-4 md:pr-10">
            {VOICE_NAME} <span className="text-xl">様</span>
          </p>
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {profile.map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-white/80">{k}</dt>
                <dd className="mt-1 font-bold leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <Section>
        <Heading lines={["毎日1起案で、", "CBTが特別では", "なくなった。"]} />
        <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
          {story.map(({ Art, t, q }) => (
            <li key={t}>
              <Art className="mx-auto w-32" />
              <h2 className="mt-5 text-center text-xl font-bold text-primary">{t}</h2>
              <p className="mt-3 leading-loose">「{q}」</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="bg-pale">
        <Heading lines={["これから受験する方へ"]} />
        <blockquote className="mx-auto mt-8 max-w-3xl text-lg font-medium leading-loose text-ink sm:text-xl sm:leading-loose">
          「CBT対策についても、単に操作方法を知るだけでなく、実際に時間を計りながら答案を作成する経験を積むことをおすすめします。」
        </blockquote>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <details className="rounded-2xl border-2 border-primary">
            <summary className="cursor-pointer p-6 text-lg font-bold text-primary">{VOICE_NAME}様の体験記の全文を読む（約3,000字）</summary>
            <div className="px-6 pb-10 sm:px-10">
              {voiceSections.map((s) => (
                <section key={s.id} className="mt-10">
                  <h2 className="text-xl font-bold text-ink">{s.heading}</h2>
                  {s.blocks.map((b, i) => (
                    <div key={b.sub ?? i} className="mt-4 space-y-4 leading-loose">
                      {b.sub && <h3 className="font-bold text-primary">{b.sub}</h3>}
                      {b.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  ))}
                </section>
              ))}
            </div>
          </details>
          <VoiceDisclaimer className="mt-5 text-sm text-ink/75" />
        </div>
      </Section>

      <Closing
        lines={["同じ画面で、", "14日間試せます。"]}
        links={[
          { href: "/features", label: "機能を見る" },
          { href: "/pricing", label: "料金を見る" },
        ]}
      />
    </article>
  )
}
