import type { MetadataRoute } from "next"
import { PRIVACY_URL } from "@/lib/site-brand"
import { SHOW_COLUMNS } from "@/lib/site-navigation"
import { SITE_URL } from "@/lib/site-url"
import { VOICE_PATH } from "@/lib/voice-r8"

/** ページを増やしたらここにも足す。 */
const paths = [
  "", "/features", "/guide", "/pricing", VOICE_PATH, "/trial", "/faq", "/updates", "/contact", "/legal", PRIVACY_URL,
  ...(SHOW_COLUMNS ? ["/columns"] : []),
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }))
}
