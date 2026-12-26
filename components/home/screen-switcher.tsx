"use client"

import { useState } from "react"
import { Screen, screens, type ScreenKey } from "@/components/home/exam-screen"
import { Laptop } from "@/components/laptop"
import { cn } from "@/lib/utils"

/** 1台のPCの画面を、論文式と短答式で切り替える。 */
export function ScreenSwitcher({ sizes }: { sizes: string }) {
  const [now, setNow] = useState<ScreenKey>("essay")
  return (
    <div>
      <Laptop>
        {(Object.keys(screens) as ScreenKey[]).map((k) => (
          <div key={k} className={cn("absolute inset-0", k !== now && "invisible")}>
            <Screen k={k} sizes={sizes} priority />
          </div>
        ))}
      </Laptop>
      <div role="group" aria-label="表示する画面" className="mt-5 flex justify-center">
        <div className="flex rounded-full bg-white/15 p-1">
          {(Object.keys(screens) as ScreenKey[]).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={k === now}
              onClick={() => setNow(k)}
              className={cn(
                "min-h-11 rounded-full px-6 font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                k === now ? "bg-white text-primary" : "hover:bg-white/15"
              )}
            >
              {screens[k].name}の画面
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
