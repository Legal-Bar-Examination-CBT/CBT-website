import { Laptop } from "@/components/laptop"
import { Screen, screens, type ScreenKey } from "@/components/home/exam-screen"
import { ScreenSwitcher } from "@/components/home/screen-switcher"
import { Cta, More } from "@/components/section"
import { cn } from "@/lib/utils"

/** side: 言葉の右にPC1台（切り替え） / center: 中央に大きくPC1台（切り替え） / pair: PC2台を並べる */
export type HeroLayout = "side" | "center" | "pair"

export function Hero({ layout = "side" }: { layout?: HeroLayout }) {
  const side = layout === "side"
  return (
    <section className="overflow-hidden bg-hero text-white">
      <div
        className={cn(
          "mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16",
          side && "grid items-center gap-10 md:grid-cols-[1fr_1.35fr] md:gap-6 lg:gap-10"
        )}
      >
        <div className={cn(!side && "md:text-center")}>
          <h1
            className={cn(
              "text-[2.125rem] font-bold leading-[1.35] max-[359px]:text-[1.875rem] sm:text-5xl sm:leading-[1.35]",
              side && "md:text-[2rem] md:leading-[1.35] lg:text-[2.5rem] lg:leading-[1.35] xl:text-5xl xl:leading-[1.35]"
            )}
          >
            <span className="inline-block">司法試験のCBTに、</span>
            <span className="inline-block">誰より早く慣れる。</span>
          </h1>
          <p className={cn("mt-5 leading-relaxed [word-break:auto-phrase] lg:text-lg lg:leading-relaxed", side ? "max-w-[30rem]" : "mx-auto max-w-3xl")}>
            法務省の体験版をもとに、本番の画面と操作を再現。論文式も短答式も演習し放題で、
            <span className="inline-block font-bold">月額2,200円（税込）。</span>
          </p>
          <div className={cn("mt-7 flex flex-wrap gap-3", !side && "md:justify-center")}>
            <Cta />
            <More href="/features" className="min-h-14 border-white bg-transparent px-7 text-white hover:bg-white hover:text-primary">機能を見る</More>
          </div>
          <p className="mt-6 text-sm font-medium">弁護士監修・予備試験対応・Mac / Windows対応</p>
        </div>

        {layout === "pair" ? (
          <ul className="mt-10 grid gap-10 md:grid-cols-2 md:gap-4 lg:gap-8">
            {(Object.keys(screens) as ScreenKey[]).map((k) => (
              <li key={k}>
                <Laptop>
                  <Screen k={k} sizes="(min-width: 768px) 560px, 100vw" priority />
                </Laptop>
                <p className="mt-4 text-center text-lg font-bold">{screens[k].name}の画面</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className={cn("-mx-2", !side && "mx-auto mt-10 max-w-4xl")}>
            <ScreenSwitcher sizes={side ? "(min-width: 768px) 700px, 100vw" : "(min-width: 896px) 800px, 100vw"} />
          </div>
        )}
      </div>
    </section>
  )
}
