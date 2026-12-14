import { Sora } from "next/font/google";
import "../src/index.css";
import "../src/App.css";
import GoogleAnalytics from "../src/components/GoogleAnalytics";
import FloatingCornerVideo from "../src/components/FloatingCornerVideo";
import AppErrorBoundary from "../src/components/AppErrorBoundary";

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export const metadata = {
  metadataBase: new URL("https://yashdeliwala.com"),
  applicationName: "Yash Google Ads Expert",
  title: {
    default: "Google Ads Expert in India | Freelancer & PPC Consultant",
    template: "%s | Yash Google Ads Expert",
  },
  description:
    "Hire Yash Deliwala, a Google Ads expert in India for Search Ads, PPC management, lead generation, conversion tracking, and Performance Max campaigns.",
  keywords: [
    "Google Ads Expert in India",
    "Google Ads Freelancer in India",
    "Google Ads Agency in India",
    "Google Ads Consultant in India",
    "Google Ads Management Services",
    "Google Search Ads Expert",
    "PPC Expert in India",
    "Performance Max Campaign Expert",
    "Lead Generation Google Ads",
    "Yash Deliwala",
  ],
  authors: [{ name: "Yash Deliwala" }],
  creator: "Yash Deliwala",
  publisher: "Yash Google Ads Expert",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Leads CRM",
  },
  icons: {
    icon: "/clients/logo (2).jpeg",
    shortcut: "/clients/logo (2).jpeg",
    apple: [
      { url: "/clients/logo (2).jpeg", sizes: "180x180", type: "image/jpeg" },
    ],
  },
  openGraph: {
    title: "Google Ads Expert in India | Freelancer & PPC Consultant",
    description:
      "Google Ads management, Search Ads, PPC campaigns, and lead generation services for businesses across India.",
    url: "https://yashdeliwala.com",
    siteName: "Yash Google Ads Expert",
    images: ["/clients/yash-deliwala.jpeg"],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Ads Expert in India | Freelancer & PPC Consultant",
    description:
      "Hire a Google Ads expert in India for Search Ads, PPC management, lead generation, and Performance Max campaigns.",
    images: ["/clients/yash-deliwala.jpeg"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "VKplgRuYlgALf6aemKFKmmM6bR0c5Eh86VhYix2600E",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Yash Deliwala - Google Ads Expert",
  alternateName: ["Yash Deliwala", "Yash Google Ads Expert", "Google Ads Freelancer in India"],
  url: "https://yashdeliwala.com",
  author: {
    "@type": "Person",
    name: "Yash Deliwala",
    jobTitle: "Google Ads Expert & PPC Consultant",
    url: "https://yashdeliwala.com",
    sameAs: [
      "https://www.linkedin.com/in/yash-deliwala",
      "https://x.com/YDeliwala94759",
      "https://github.com/deliwalayash",
    ],
  },
};

const siteNavigationSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [
    {
      "@type": "SiteNavigationElement",
      position: 1,
      name: "Google Ads Agency India",
      description: "Full-service Google Ads campaign management and agency services in India.",
      url: "https://yashdeliwala.com/google-ads-agency-india",
    },
    {
      "@type": "SiteNavigationElement",
      position: 2,
      name: "Google Ads Blog",
      description: "Google Ads tips, PPC strategies, and lead generation guides.",
      url: "https://yashdeliwala.com/blogs",
    },
    {
      "@type": "SiteNavigationElement",
      position: 3,
      name: "Contact Yash Deliwala",
      description: "Book a consultation or reach out to Yash Deliwala.",
      url: "https://yashdeliwala.com/contact",
    },
    {
      "@type": "SiteNavigationElement",
      position: 4,
      name: "Google Ads Expert Surat",
      description: "PPC campaign management and Search Ads support in Surat.",
      url: "https://yashdeliwala.com/google-ads-expert-surat",
    },
    {
      "@type": "SiteNavigationElement",
      position: 5,
      name: "Google Ads Expert Ahmedabad",
      description: "Google Ads management and PPC consultation in Ahmedabad.",
      url: "https://yashdeliwala.com/google-ads-expert-ahmedabad",
    },
    {
      "@type": "SiteNavigationElement",
      position: 6,
      name: "Google Ads Expert Mumbai",
      description: "Google Search Ads and lead generation campaigns in Mumbai.",
      url: "https://yashdeliwala.com/google-ads-expert-mumbai",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={sora.className} suppressHydrationWarning>
        <div id="app-root" suppressHydrationWarning>
          <AppErrorBoundary>
            {children}
            <AppErrorBoundary fallback={null}>
              <FloatingCornerVideo />
            </AppErrorBoundary>
            <AppErrorBoundary fallback={null}>
              <GoogleAnalytics />
            </AppErrorBoundary>
          </AppErrorBoundary>
          <script
            type="application/ld+json"
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
          />
          <script
            type="application/ld+json"
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationSchema) }}
          />
          <noscript
            suppressHydrationWarning
            dangerouslySetInnerHTML={{
              __html:
                '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PMD4SPD5" height="0" width="0" style="display:none;visibility:hidden"></iframe>',
            }}
          />
        </div>
      </body>
    </html>
  );
}
