import type { Metadata } from "next"
import { LandingTemplate } from "@/components/landing/landing-template"
import { builtInPage } from "@/lib/landing-content"

const url = `https://www.timberstudio.co.za/lp/${builtInPage.slug}`

export const metadata: Metadata = {
  title: { absolute: builtInPage.metaTitle },
  description: builtInPage.metaDescription,
  // Ad-only page: keep it out of Google search results.
  robots: { index: false, follow: true },
  alternates: { canonical: url },
  openGraph: {
    title: builtInPage.metaTitle,
    description: builtInPage.metaDescription,
    url,
    type: "website",
    images: [{ url: builtInPage.heroImages[0].src, alt: builtInPage.heroImages[0].alt }],
  },
}

export default function Page() {
  return <LandingTemplate c={builtInPage} />
}
