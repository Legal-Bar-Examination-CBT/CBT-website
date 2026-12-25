/**
 * サイトの住所。Vercelでは、本番に割り当てた独自ドメイン（なければ vercel.app）が自動で入る。
 * shihou-cbt.com をこのサイトに切り替えると、sitemap や共有画像のURLも次の公開から切り替わる。
 */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://shihou-cbt.com"
