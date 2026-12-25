"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { headerFeatures, headerNavItems } from "@/lib/site-navigation"
import { APP_URL, SITE_NAME } from "@/lib/site-brand"

const itemClass =
  "flex h-11 items-center whitespace-nowrap rounded-none border-b-[3px] border-transparent bg-transparent px-2.5 text-sm font-medium text-ink hover:bg-transparent hover:text-primary focus:bg-transparent lg:px-4"
const currentClass = "border-primary font-bold text-primary"

/** 2段構成。768px以上では全ページへのリンクを常に表示し、それ未満だけメニューに畳む。 */
export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <Image src="/logo.webp" alt="" width={144} height={144} sizes="40px" className="size-9 shrink-0 rounded-lg object-contain" priority />
          <span className="text-[13px] font-bold leading-tight text-ink sm:text-base">
            {/* 狭い画面では「CBT」の後で折り返す */}
            <span className="inline-block">{SITE_NAME.slice(0, 7)}</span>
            <span className="inline-block">{SITE_NAME.slice(7)}</span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="outline" className="hidden border-primary bg-white font-bold text-primary hover:bg-pale hover:text-primary md:inline-flex">
            <a href={APP_URL}>ログイン</a>
          </Button>
          <Button asChild className="hidden bg-cta font-bold text-ink hover:bg-cta/85 md:inline-flex">
            <Link href="/trial">無料で試す</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" className="h-11 gap-1.5 px-2 font-bold text-ink">
                <Menu className="size-6" />
                メニュー
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[310px] gap-5 overflow-y-auto p-6" aria-describedby={undefined}>
              <SheetTitle>メニュー</SheetTitle>
              <nav aria-label="メイン" className="flex flex-col divide-y border-y">
                <div className="py-3.5">
                  <SheetClose asChild>
                    <Link href="/features" className="block font-bold">機能</Link>
                  </SheetClose>
                  <ul className="mt-2 pl-4">
                    {headerFeatures.map((f) => (
                      <li key={f.href}>
                        <SheetClose asChild>
                          <Link href={f.href} className="block py-2 text-sm">{f.title}</Link>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                </div>
                {headerNavItems.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link href={item.href} className="py-3.5 font-bold">{item.title}</Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="grid gap-3">
                <Button asChild size="lg" variant="outline" className="border-primary bg-white font-bold text-primary">
                  <a href={APP_URL}>ログイン</a>
                </Button>
                <SheetClose asChild>
                  <Button asChild size="lg" className="bg-cta font-bold text-ink hover:bg-cta/85">
                    <Link href="/trial">無料で試す</Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="hidden border-t md:block">
        <div className="mx-auto max-w-7xl px-3.5 lg:px-4">
          {/* viewport={false}: 共有ビューポートだと高さ計算で空箱になるため、項目の直下に出す */}
          <NavigationMenu viewport={false} className="max-w-none justify-start" aria-label="メイン">
            <NavigationMenuList className="justify-start gap-0">
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(itemClass, "data-[state=open]:bg-transparent data-[state=open]:text-primary data-[state=open]:hover:bg-transparent", pathname === "/features" && currentClass)}
                >
                  機能
                </NavigationMenuTrigger>
                <NavigationMenuContent className="left-0 top-full z-[100] !w-[34rem] !overflow-visible p-3">
                  <ul className="grid grid-cols-2 gap-1">
                    {headerFeatures.map((f) => (
                      <li key={f.href}>
                        <NavigationMenuLink asChild>
                          <Link href={f.href} className="block rounded-md p-3 hover:bg-pale focus:bg-pale">
                            <span className="block font-bold text-primary">{f.title}</span>
                            <span className="block text-sm text-foreground">{f.description}</span>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                    <li>
                      <NavigationMenuLink asChild>
                        <Link href="/features" className="block h-full rounded-md p-3 hover:bg-pale focus:bg-pale">
                          <span className="block font-bold text-primary">機能の一覧</span>
                          <span className="block text-sm text-foreground">すべてまとめて見る</span>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              {headerNavItems.map((item) => {
                const current = pathname === item.href || pathname.startsWith(`${item.href}/`)
                return (
                  <NavigationMenuItem key={item.href}>
                    <Link href={item.href} aria-current={current ? "page" : undefined} className={cn(itemClass, current && currentClass)}>
                      {item.title}
                    </Link>
                  </NavigationMenuItem>
                )
              })}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </header>
  )
}
