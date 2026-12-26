import type { ReactNode } from "react"

/** ノートPCの枠。中身は 16:10 の演習画面。枠はCSSなので、どの大きさでもぼけない。 */
export function Laptop({ children }: { children: ReactNode }) {
  return (
    <div>
      <div className="mx-[6%] rounded-t-[clamp(10px,1.4vw,18px)] bg-[#14161c] p-[clamp(6px,0.8vw,11px)] pb-[clamp(8px,1vw,14px)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-white">{children}</div>
      </div>
      <div className="relative h-[clamp(9px,1.1vw,16px)] rounded-b-[1.5rem] bg-[#cfd6e0]">
        <div className="absolute left-1/2 top-0 h-1/2 w-[15%] -translate-x-1/2 rounded-b-md bg-[#9aa5b5]" />
      </div>
    </div>
  )
}
