import { VOICE_REWARD_NOTE } from "@/lib/voice-r8"

export function VoiceDisclaimer({ className }: { className?: string }) {
  return (
    <p className={className}>
      {VOICE_REWARD_NOTE}内容はご本人の体験に基づく感想で、合格を保証するものではありません。イラストはイメージです。
    </p>
  )
}
