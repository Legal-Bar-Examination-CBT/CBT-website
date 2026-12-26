import type { Metadata } from "next"
import Link from "next/link"
import type { ReactNode } from "react"
import { PageHeader } from "@/components/page-header"
import { PRIVACY_URL, SITE_NAME, TERMS_URL } from "@/lib/site-brand"

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記",
  description: "司法試験CBT問題演習ビューワーの、特定商取引法に基づく表記です。",
}

const link = "text-primary underline underline-offset-4"

const rows: [string, ReactNode][] = [
  ["販売事業者", "中野通り法律事務所"],
  ["運営責任者", "弁護士 関 智之"],
  ["所在地", "東京都中野区新井2丁目30番4号 I・F・Oビル4階A号室"],
  ["電話番号", "メールでご請求いただければ、遅滞なくお知らせします。"],
  ["メールアドレス", <a key="m" href="mailto:info@shihou-cbt.com" className={link}>info@shihou-cbt.com</a>],
  ["サービス名", SITE_NAME],
  ["販売価格", "月額2,200円（税込）。最初の14日間は無料でお試しいただけます。"],
  ["販売価格以外の費用", "インターネットの接続料金や通信料金は、お客様のご負担となります。"],
  ["支払方法", "クレジットカード（Stripeの決済ページでお支払いいただきます）"],
  ["支払時期", "購入手続きの際にお支払いいただき、以後は解約されるまで1か月ごとに自動で更新、請求します。無料体験の後も続けてご利用になる場合は、購入手続きが必要です。"],
  ["提供時期", "無料体験は、お申し込み後に発行する招待コードで登録するとご利用いただけます。有料での利用は、決済の完了後すぐに始められます。"],
  [
    "解約",
    <>アプリの設定画面から契約管理画面へ進み、いつでもお手続きいただけます。解約後も、お支払い済みの期間の最終日までご利用いただけます。ご不明な点は<Link href="/contact" className={link}>お問い合わせ</Link>ください。</>,
  ],
  ["返品・返金", "サービスの性質上、返品はお受けしていません。お支払い済みの料金は、期間の途中で解約された場合も返金しません。"],
  ["動作環境", "WindowsまたはMacのパソコン。Google Chrome、Safari、Firefox、Microsoft Edgeの最新版を推奨します。"],
]

export default function LegalPage() {
  return (
    <div className="bg-white">
      <PageHeader title="特定商取引法に基づく表記" lines={["特定商取引法に", "基づく表記"]} />
      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-16">
        <dl className="divide-y border-y">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="font-bold text-ink">{k}</dt>
              <dd className="leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 leading-relaxed">
          あわせて<a href={TERMS_URL} className={link}>利用規約</a>と<Link href={PRIVACY_URL} className={link}>プライバシーポリシー</Link>もご確認ください。
        </p>
      </div>
    </div>
  )
}
