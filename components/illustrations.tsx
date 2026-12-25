import type { ReactNode } from "react"

/** 旧サイトの人物イラスト（太い線・青・黄）に合わせて描いた小物。 */
const LINE = "#231815"
const BLUE = "#3d8dcc"
const SKY = "#bfe0f5"
const YELLOW = "#febe69"
const RED = "#e8605a"

function Art({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className={className} fill="none" stroke={LINE} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

type P = { className?: string }
const label = { fill: LINE, stroke: "none", fontWeight: 700, textAnchor: "middle" as const }

export const PastExams = ({ className }: P) => (
  <Art className={className}>
    <path d="M30 14 74 20 67 78 23 72Z" fill={SKY} />
    <path d="M22 18h46v62H22Z" fill="#fff" />
    <path d="M30 50h30M30 59h30M30 68h19" />
    <rect x="14" y="26" width="42" height="16" rx="3" fill={BLUE} />
    <text x="35" y="38" fontSize="11" {...label} fill="#fff">16年分</text>
  </Art>
)

export const SavedAnswer = ({ className }: P) => (
  <Art className={className}>
    <path d="M20 12h36l16 16v54H20Z" fill="#fff" />
    <path d="M56 12v16h16" fill={SKY} />
    <path d="M29 40h33M29 50h33M29 60h18" />
    <circle cx="68" cy="68" r="17" fill={YELLOW} />
    <path d="M68 59v17M61 69.5l7 7 7-7" />
  </Art>
)

export const Scored = ({ className }: P) => (
  <Art className={className}>
    <path d="M18 14h52v68H18Z" fill="#fff" />
    <path d="M44 28h17M44 48h17M44 68h10" />
    <g stroke={RED} strokeWidth="3.4">
      <circle cx="31" cy="28" r="6" />
      <circle cx="31" cy="48" r="6" />
      <path d="M26 63l10 10M36 63 26 73" />
    </g>
    <path d="M85 36 64 75l-9 6 1-11 21-39Z" fill={BLUE} />
    <path d="M56 70l8 5" />
  </Art>
)

export const PdfFolder = ({ className }: P) => (
  <Art className={className}>
    <path d="M12 26h24l7 8h41v46H12Z" fill={BLUE} />
    <path d="M25 12h46v44H25Z" fill="#fff" />
    <path d="M33 21h16" />
    <text x="48" y="41" fontSize="14" {...label} fill={RED}>PDF</text>
    <path d="M8 46h80l-6 36H14Z" fill={SKY} />
  </Art>
)

export const LaptopArt = ({ className }: P) => (
  <Art className={className}>
    <path d="M18 20h60v44H18Z" fill="#fff" />
    <path d="M24 26h22v32H24Z" fill={SKY} />
    <path d="M53 29h18M53 38h18M53 47h11" />
    <path d="M8 64h80l-5 12H13Z" fill={YELLOW} />
    <path d="M40 64h16" strokeWidth="5" />
  </Art>
)

export const Calendar14 = ({ className }: P) => (
  <Art className={className}>
    <path d="M14 20h68v62H14Z" fill="#fff" />
    <path d="M14 20h68v17H14Z" fill={BLUE} />
    <path d="M31 13v14M65 13v14" strokeWidth="4.5" />
    <text x="48" y="65" fontSize="27" {...label}>14</text>
    <text x="48" y="77" fontSize="9" {...label}>日間無料</text>
  </Art>
)

export const Study = ({ className }: P) => (
  <Art className={className}>
    <path d="M48 32c-9-7-22-8-36-6v46c14-2 27-1 36 6Z" fill="#fff" />
    <path d="M48 32c9-7 22-8 36-6v46c-14-2-27-1-36 6Z" fill={SKY} />
    <path d="M20 38c7-.6 13 0 19 3M20 48c7-.6 13 0 19 3M20 58c7-.6 13 0 19 3" />
    <path d="M84 12 63 48l-8 6 0-10 21-37Z" fill={YELLOW} />
    <path d="M55 44l8 4" />
  </Art>
)

export const FormSheet = ({ className }: P) => (
  <Art className={className}>
    <path d="M18 18h60v66H18Z" fill={BLUE} />
    <path d="M25 26h46v51H25Z" fill="#fff" />
    <path d="M36 12h24v12H36Z" fill={YELLOW} />
    <path d="M32 37h9M32 49h9M32 61h9M48 37h16M48 49h16M48 61h10" />
  </Art>
)

export const CodeMail = ({ className }: P) => (
  <Art className={className}>
    <path d="M10 40 48 12l38 28v42H10Z" fill={BLUE} />
    <path d="M20 26h56v38H20Z" fill="#fff" />
    <text x="48" y="38" fontSize="8.5" {...label}>招待コード</text>
    <path d="M29 47h38" strokeWidth="6" strokeDasharray="0.1 9.4" />
    <path d="M10 42 48 66l38-24v40H10Z" fill={SKY} />
  </Art>
)
