/** @type {import('next').NextConfig} */
const nextConfig = {
  // Firebase Hosting に置くため、全ページを out/ に書き出す。サーバー側の処理は使えない。
  output: 'export',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
