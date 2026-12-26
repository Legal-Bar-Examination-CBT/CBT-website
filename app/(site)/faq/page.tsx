import type { Metadata } from "next"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { PageHeader } from "@/components/page-header"
import { Closing, Heading, More, Section } from "@/components/section"

export const metadata: Metadata = {
  title: "よくある質問",
  description: "司法試験CBT問題演習ビューワーに関するよくある質問をまとめました。サービスの利用方法、料金、機能についてお答えします。",
}

const faqCategories = [
  {
    id: "registration",
    title: "利用登録について",
    questions: [
      {
        question: "招待コードはどこで入手できますか？",
        answer: "無料体験のフォームからお申し込みいただくと、発行ページのURLと招待パスコードが自動返信のメールで届きます。発行ページで入力すると、招待コードが表示されます。コードは、発行したときと同じメールアドレスでのみ使えます。メールが見当たらないときは、迷惑メールのフォルダもご確認ください。",
      },
      {
        question: "無料体験はありますか？",
        answer: "はい、最初の14日間は無料です。お申し込み後に招待コードを発行して登録すると、体験を始められます。",
      },
      {
        question: "退会するにはどうすればいいですか？",
        answer: "アプリの設定画面からお手続きいただけます。退会すると、契約中の有料プランもその場で解約されます。お支払い済みの期間の最終日まで使いたい場合は、退会ではなく解約の手続きをしてください。",
      },
      {
        question: "Googleアカウントでログインできますか？",
        answer: "登録済みの方はご利用いただけます。現在は招待制のため、Googleアカウントでの新規登録は停止しています。新しく登録する方は、メールアドレスと招待コードをお使いください。",
      },
    ],
  },
  {
    id: "features",
    title: "機能について",
    questions: [
      {
        question: "対応している年度は？",
        answer: "平成23年から令和8年まで、16年分の過去問を収録しています。司法試験と予備試験の、論文式・短答式に対応しています。予備試験の短答式は、平成25年からの14年分です。",
      },
      {
        question: "対応している科目は？",
        answer: "司法試験は、論文式が基本7科目と選択科目、短答式が憲法・民法・刑法の3科目です。予備試験は、論文式が基本7科目と法律実務基礎（民事・刑事）、一般教養、短答式が法律科目と一般教養です。予備試験の論文式の選択科目は、収録していません。",
      },
      {
        question: "スマートフォンでも使えますか？",
        answer: "本番と同じくパソコンの画面で練習するためのサービスです。WindowsまたはMacのパソコンでご利用ください。",
      },
      {
        question: "オフラインでも使えますか？",
        answer: "インターネット接続が必要です。オンラインの環境でご利用ください。",
      },
      {
        question: "AIの機能はありますか？",
        answer: "「AIノートテーキング」を準備中です。現在はまだお使いいただけません。公開の際はアップデート情報に掲載します。",
      },
    ],
  },
  {
    id: "pricing",
    title: "料金について",
    questions: [
      {
        question: "料金プランを教えてください",
        answer: "月額税込2,200円で、論文式と短答式の両方を無制限でご利用いただけます。",
      },
      {
        question: "支払い方法は？",
        answer: "クレジットカード（Visa、Mastercard、American Express、JCB）に対応しています。毎月自動で請求されます。",
      },
      {
        question: "解約はいつでもできますか？",
        answer: "はい、いつでも解約可能です。解約後も、お支払い済みの期間の最終日までご利用いただけます。解約に際して違約金などは一切発生しません。",
      },
    ],
  },
  {
    id: "technical",
    title: "困ったときは",
    questions: [
      {
        question: "推奨ブラウザは？",
        answer: "Google Chrome、Safari、Firefox、Microsoft Edgeの最新版を推奨しております。WindowsとMacの両方に対応しています。",
      },
      {
        question: "PDFが表示されません",
        answer: "ブラウザのキャッシュをクリアするか、別のブラウザでお試しください。それでも解決しない場合は、お問い合わせフォームよりご連絡ください。",
      },
      {
        question: "答案が保存されません",
        answer: "まずインターネット接続を確認し、もう一度保存してください。解決しない場合は、画面を閉じずにお問い合わせください。",
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="bg-white">
      <PageHeader title="よくある質問">登録、機能、料金についての質問と答えをまとめました。</PageHeader>

      <nav aria-label="このページの内容" className="border-b">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-7 gap-y-1 px-5 py-3 sm:px-8">
          {faqCategories.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="inline-flex min-h-11 items-center font-bold text-primary hover:underline">{c.title}</a>
            </li>
          ))}
        </ul>
      </nav>

      {faqCategories.map((category, i) => (
        <Section key={category.id} id={category.id} className={`lg:py-16 ${i % 2 ? "bg-pale" : ""}`}>
          <div className="grid gap-6 md:grid-cols-[13rem_1fr] md:gap-10 lg:grid-cols-[17rem_1fr]">
            <h2 className="text-2xl font-bold leading-snug text-ink md:pt-4">{category.title}</h2>
            <Accordion type="multiple" className={`rounded-2xl bg-white px-5 sm:px-8 ${i % 2 ? "" : "border"}`}>
              {category.questions.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger className="py-5 text-base font-bold leading-relaxed text-ink sm:text-lg [&>svg]:mt-1 [&>svg]:size-5 [&>svg]:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-base leading-relaxed">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Section>
      ))}

      <Section className="text-center">
        <Heading lines={["答えが", "見つからないときは"]} />
        <p className="mt-5 leading-relaxed">お問い合わせフォームから、お気軽にご質問ください。</p>
        <More href="/contact" className="mt-7">お問い合わせ</More>
      </Section>

      <Closing lines={["まずは14日間、", "無料で。"]} links={[{ href: "/pricing", label: "料金を見る" }]} />
    </div>
  )
}
