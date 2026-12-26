import type { Metadata } from "next"
import { ApplicationForm } from "@/components/application-form"
import { PageHeader } from "@/components/page-header"
import { Heading, More, Section } from "@/components/section"

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "司法試験CBT問題演習ビューワーへのご質問、ご意見、不具合のご報告はこちらのフォームからお送りください。",
}

export default function ContactPage() {
  return (
    <div className="bg-white">
      <PageHeader title="お問い合わせ">ご質問、ご意見、不具合のご報告など、お気軽にお問い合わせください。</PageHeader>

      <section className="mx-auto max-w-3xl px-5 py-10 sm:px-8 lg:py-14">
        <ApplicationForm />
        <p className="mt-6 leading-relaxed">返信までに2〜3日かかる場合があります。</p>
      </section>

      <Section className="bg-pale text-center">
        <Heading lines={["お問い合わせの前に"]} />
        <p className="mt-5 leading-relaxed">よくある質問で、すぐに解決できる場合があります。</p>
        <More href="/faq" className="mt-7">よくある質問を見る</More>
      </Section>
    </div>
  )
}
