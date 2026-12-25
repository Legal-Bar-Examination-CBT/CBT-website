import Image from "next/image"

export const screens = {
  essay: {
    name: "論文式",
    src: "/app/essay.jpg",
    alt: "論文式の演習画面。左に問題、右上に法文、右下に答案",
  },
  mcq: {
    name: "短答式",
    src: "/app/mcq.jpg",
    alt: "短答式の演習画面。左に問題、右に解答内容の一覧",
  },
} as const

export type ScreenKey = keyof typeof screens

export function Screen({ k, sizes, priority }: { k: ScreenKey; sizes: string; priority?: boolean }) {
  const s = screens[k]
  return <Image src={s.src} alt={s.alt} fill sizes={sizes} priority={priority} className="object-cover object-left-top" />
}
