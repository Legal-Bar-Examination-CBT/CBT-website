import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { SITE_NAME } from "@/lib/site-brand"

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "司法試験CBT問題演習ビューワーのプライバシーポリシーです。",
}

/**
 * 第1〜8条は演習アプリの /privacy-policy と同じ文面（2025年12月24日制定）。変更するときは両方を揃えること。
 * 第9条はこのサイトだけのもの。Google アナリティクスを外すときは一緒に消す。
 */
type Block = string | string[]
const sections: { h: string; body: Block[] }[] = [
  {
    h: "1. 法令等の遵守",
    body: [
      "本サービス運営者（以下「運営者」といいます。）は、司法試験CBT問題演習ビューワー（以下「本サービス」といいます。）に関して、個人情報の保護に関する法律（以下「個人情報保護法」といいます）その他個人情報に関する法令、本ポリシーで定めた事項その他の規範を遵守します。",
    ],
  },
  {
    h: "2. 収集する情報",
    body: [
      "運営者が本サービスを提供する過程で以下の利用者の個人情報を取り扱います。",
      ["氏名", "電話番号", "メールアドレス", "所属", "利用者が本サービス上で入力したその他の個人情報"],
    ],
  },
  {
    h: "3. 個人情報の利用目的",
    body: [
      "運営者は、収集した情報を以下の目的で利用します。",
      [
        "本サービスの提供および運営",
        "本サービスに関する契約の締結及びその履行",
        "本サービスの利用状況の確認および本サービスに係る利用料金の請求、支払いの有無・状況等の確認",
        "利用者からのお問い合わせ対応",
        "本サービスの利用に関連して利用者に生じたトラブル等への対応",
        "サービスの品質向上および新機能の開発",
        "本サービスに関する利用規約、本ポリシー等への違反その他不正行為への対応",
        "適用される法律に基づく義務の履行又は権利の行使",
        "本サービスに関するアンケートの実施",
        "ユーザー管理のためのメールアドレスの認証および確認",
        "電子メール等を用いたダイレクトマーケティング等の広告活動",
      ],
    ],
  },
  {
    h: "4. 個人データの第三者提供",
    body: [
      "運営者は、以下の場合を除き、利用者の個人データを、法令等に定められた場合を除き、利用者の事前同意なくして第三者に提供することはありません。但し、次の場合は第三者への提供には該当しません。",
      [
        "利用目的の達成に必要な範囲内において個人データの取扱いの全部又は一部を委託することに伴って個人データを提供する場合",
        "合併その他の事由による事業の承継に伴って個人データが提供される場合",
        "個人情報保護法の定めに基づき共同利用する場合",
      ],
    ],
  },
  {
    h: "5. 安全管理措置",
    body: [
      "運営者は、個人データの取扱いについて、個人情報保護法、その他個人情報に関する法令および本ポリシーに従い、漏えい・滅失・毀損の防止その他の個人データの安全管理のために必要かつ適切な措置を講じます。",
    ],
  },
  {
    h: "6. 利用者の権利",
    body: [
      "利用者は、運営者に対して、運営者所定の手続に従い、利用者本人が識別される保有個人データの利用目的の通知、保有個人データまたは第三者提供記録の開示、保有個人データの内容の訂正・追加、保有個人データの利用の停止・消去・第三者提供の停止を求めることができ、運営者は法令の定めに従い、合理的な期間、妥当な範囲でこれに速やかに応じます。具体的な請求方法については、第8条記載の運営者の問合せ窓口にお問い合わせください。",
    ],
  },
  {
    h: "7. プライバシーポリシーの変更",
    body: [
      "運営者は、必要に応じて本ポリシーを変更することがあります。変更内容は、本サービスの画面または公式ウェブサイト上で通知します。変更後に利用者が本サービスを利用した場合、変更内容に同意したものとみなします。",
    ],
  },
  {
    h: "8. お問い合わせ窓口",
    body: [
      "運営者は、利用者からの個人情報の取り扱いに関するお問い合わせ、ご意見、保有個人データの取扱いに関する苦情のお申し出その他のお問い合わせ等は、以下までご連絡ください。",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <div className="bg-white">
      <PageHeader title="プライバシーポリシー" />
      <div id="policy" className="mx-auto max-w-3xl px-5 py-10 sm:px-8 lg:py-16">
        {sections.map((s) => (
          <section key={s.h} className="mb-10">
            <h2 className="text-xl font-bold text-ink">{s.h}</h2>
            {s.body.map((b, i) =>
              typeof b === "string" ? (
                <p key={i} className="mt-3 leading-loose">{b}</p>
              ) : (
                <ul key={i} className="mt-3 list-disc space-y-1.5 pl-6 leading-relaxed marker:text-primary">
                  {b.map((x) => <li key={x}>{x}</li>)}
                </ul>
              )
            )}
          </section>
        ))}
        <div className="space-y-1 rounded-2xl bg-pale p-6 leading-relaxed">
          <p>本サービス運営者</p>
          <p className="font-bold">{SITE_NAME}事務局</p>
          <p>連絡先：<a href="mailto:info@shihou-cbt.com" className="text-primary underline underline-offset-4">info@shihou-cbt.com</a></p>
        </div>
        <section className="mt-10">
          <h2 className="text-xl font-bold text-ink">9. アクセス解析ツールの利用</h2>
          <p className="mt-3 leading-loose">
            本ウェブサイトでは、利用状況の把握と改善のため、Google LLCが提供するGoogleアナリティクスを利用しています。GoogleアナリティクスはCookie等を使用して、閲覧したページ、利用環境等の情報を収集し、これらの情報はGoogle LLCに送信されます。収集される情報に、氏名、メールアドレス等の利用者を直接特定する情報は含まれません。
          </p>
          <p className="mt-3 leading-loose">
            Googleによる情報の取扱いについては、「<a href="https://policies.google.com/technologies/partner-sites?hl=ja" className="text-primary underline underline-offset-4">Googleのサービスを使用するサイトやアプリから収集した情報のGoogleによる使用</a>」をご確認ください。利用者は、ブラウザの設定でCookieを無効にすることにより、情報の収集を拒否できます。
          </p>
        </section>
        <p className="mt-8 text-right">2025年12月24日制定<br />2026年12月26日改定</p>
      </div>
    </div>
  )
}
