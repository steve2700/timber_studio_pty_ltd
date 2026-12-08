import type { Metadata } from "next"
import { LandingTemplate } from "@/components/landing/landing-template"
import { kitchenFittersPage } from "@/lib/landing-content"

const url = `https://www.timberstudio.co.za/lp/${kitchenFittersPage.slug}`

export const metadata: Metadata = {
  title: { absolute: kitchenFittersPage.metaTitle },
  description: kitchenFittersPage.metaDescription,
  // Ad-only page: keep it out of Google search results.
  robots: { index: false, follow: true },
  alternates: { canonical: url },
  openGraph: {
    title: kitchenFittersPage.metaTitle,
    description: kitchenFittersPage.metaDescription,
    url,
    type: "website",
    images: [{ url: kitchenFittersPage.heroImages[0].src, alt: kitchenFittersPage.heroImages[0].alt }],
  },
}

export default function Page() {
  return <LandingTemplate c={kitchenFittersPage} />
}
