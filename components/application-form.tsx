/**
 * 現行サイト（ペライチ）で稼働中の申込・問い合わせフォーム。ペライチ解約時は差し替えが必要。
 * 高さは中身に自動で合わない。ペライチで欄を増減したら、送信ボタンが切れないか見て直すこと。
 */
export function ApplicationForm() {
  return (
    <div className="@container">
      <iframe
        src="https://peraichiapp.com/embedded/forms/08efa050-8c57-013e-167c-0a58a9feac02"
        title="無料体験・お問い合わせフォーム"
        className="block h-[980px] w-full rounded-2xl border bg-white @lg:h-[910px]"
      />
    </div>
  )
}
