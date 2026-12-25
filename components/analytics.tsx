import Script from "next/script"

const GA_ID = "G-GH00BF2D3H"

/** Googleアナリティクス。確認用URLや開発中のアクセスを混ぜないよう、本番の住所でだけ動かす。 */
export function Analytics() {
  return (
    <Script id="ga" strategy="afterInteractive">
      {`if (location.hostname === "shihou-cbt.com") {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", "${GA_ID}");
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=${GA_ID}";
  document.head.appendChild(s);
}`}
    </Script>
  )
}
