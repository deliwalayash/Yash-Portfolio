"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

export default function GoogleAnalytics() {
  const [mounted, setMounted] = useState(false);
  const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-FX8KY99KSZ";
  const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-8458131593";
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-PMD4SPD5";

  useEffect(() => {
    setMounted(true);
  }, []);

  // Defer third-party analytics injection until after React hydration completes
  // so adblockers or privacy extensions can never interfere with hydration.
  if (!mounted) return null;

  return (
    <>
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        onError={() => {
          // Gracefully ignore when blocked by adblockers or privacy extensions
        }}
      >
        {`
          try {
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              j.onerror=function(){};
              if(f && f.parentNode){f.parentNode.insertBefore(j,f);}
            })(window,document,'script','dataLayer','${gtmId}');
          } catch (e) {}
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId || gaId}`}
        strategy="lazyOnload"
        onError={() => {
          // Gracefully ignore when blocked by adblockers or privacy extensions
        }}
      />
      <Script
        id="google-tag-init"
        strategy="lazyOnload"
        onError={() => {
          // Gracefully ignore when blocked by adblockers or privacy extensions
        }}
      >
        {`
          try {
            window.dataLayer = window.dataLayer || [];
            function gtag(){try{window.dataLayer.push(arguments);}catch(e){}}
            window.gtag = window.gtag || gtag;
            gtag('js', new Date());
            ${gaId ? `gtag('config', '${gaId}');` : ""}
            ${googleAdsId ? `gtag('config', '${googleAdsId}');` : ""}
          } catch (e) {}
        `}
      </Script>
    </>
  );
}
