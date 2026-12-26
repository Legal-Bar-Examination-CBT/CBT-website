import Link from "next/link"
import type { ReactNode } from "react"

/** 下層ページ共通の見出し。パンくずで必ずトップへ戻れるようにする。長い題名は lines で折り返す位置を決める。 */
export function PageHeader({ title, lines = [title], children }: { title: string; lines?: string[]; children?: ReactNode }) {
  return (
    <header className="bg-pale">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-6 sm:px-8 lg:pb-14">
        <nav aria-label="パンくず" className="text-sm">
          <Link href="/" className="text-primary underline underline-offset-4">ホーム</Link>
          <span aria-hidden="true" className="mx-2 text-ink/60">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <h1 className="mt-6 text-balance text-2xl font-bold text-ink min-[430px]:text-3xl sm:text-4xl">
          {lines.map((l) => (
            <span key={l} className="inline-block">{l}</span>
          ))}
        </h1>
        {children && <p className="mt-4 max-w-2xl leading-relaxed sm:text-lg sm:leading-relaxed">{children}</p>}
      </div>
    </header>
  )
}
