import { VOICE_PATH } from "@/lib/voice-r8"

/** コラムへの入口（メニュー・トップ・フッター）を出すか。ページ自体は false でも /columns で開ける。 */
export const SHOW_COLUMNS: boolean = false

/** 「機能」メニューの中身。機能ページの見出しと同じ順番にする。 */
export const headerFeatures = [
  { title: "論文式演習", href: "/features#ronbun", description: "問題・法文・答案を並べて起案する" },
  { title: "短答式演習", href: "/features#tantou", description: "解いて、その場で採点する" },
  { title: "収録過去問", href: "/features#kakomon", description: "平成23年〜令和8年の16年分" },
  { title: "保存と復習", href: "/features#review", description: "答案の保存、Word出力、復習リスト" },
  { title: "AIノートテーキング", href: "/features#ai", description: "準備中" },
] as const

/** サイト全体で共通のヘッダーナビ定義（単一の参照元）。「機能」はヘッダー側で headerFeatures を開く。 */
export const headerNavItems: { title: string; href: string }[] = [
  { title: "使い方", href: "/guide" },
  { title: "料金比較", href: "/pricing" },
  { title: "合格者の声", href: VOICE_PATH },
  ...(SHOW_COLUMNS ? [{ title: "コラム", href: "/columns" }] : []),
  { title: "アップデート", href: "/updates" },
  { title: "よくある質問", href: "/faq" },
  { title: "お問い合わせ", href: "/contact" },
]
