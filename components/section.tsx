import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn("scroll-mt-20 md:scroll-mt-28 py-16 lg:py-24", className)}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  )
}

/** 見出し。lines の区切りでだけ折り返すので、スマホでも単語の途中で切れない。 */
export function Heading({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <h2 className={cn("text-center text-[1.625rem] font-bold leading-snug text-ink max-[359px]:text-2xl sm:text-3xl lg:text-4xl lg:leading-snug", className)}>
      {lines.map((l) => (
        <span key={l} className="inline-block">
          {l}
        </span>
      ))}
    </h2>
  )
}

export function Cta({ className }: { className?: string }) {
  return (
    <Link
      href="/trial"
      className={cn(
        "inline-flex min-h-14 items-center justify-center rounded-full bg-cta px-9 text-lg font-bold text-ink hover:bg-cta/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
        className
      )}
    >
      14日間無料で試す
    </Link>
  )
}

/** 下層ページへ進むリンク。 */
export function More({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary bg-white px-6 font-bold text-primary hover:bg-primary hover:text-white",
        className
      )}
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-5" />
    </Link>
  )
}

/** 各ページの最後に置く申し込みの案内。links には、まだ迷っている人が次に見るページを渡す。 */
export function Closing({ lines, links = [] }: { lines: string[]; links?: { href: string; label: string }[] }) {
  return (
    <Section className="bg-hero text-center">
      <Heading lines={lines} className="text-white" />
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Cta />
        {links.map((l) => (
          <More key={l.href} href={l.href} className="min-h-14 border-white bg-transparent px-8 text-white hover:bg-white hover:text-primary">
            {l.label}
          </More>
        ))}
      </div>
    </Section>
  )
}
