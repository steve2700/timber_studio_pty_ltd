import type { Metadata } from "next"
import { LandingTemplate } from "@/components/landing/landing-template"
import { kitchensPage } from "@/lib/landing-content"

const url = `https://www.timberstudio.co.za/lp/${kitchensPage.slug}`

export const metadata: Metadata = {
  title: { absolute: kitchensPage.metaTitle },
  description: kitchensPage.metaDescription,
  // Ad-only page: keep it out of Google search results so it doesn't compete
  // with /kitchen-renovations and /built-in-cupboards. Remove this line if you
  // ever want it indexed.
  robots: { index: false, follow: true },
  alternates: { canonical: url },
  openGraph: {
    title: kitchensPage.metaTitle,
    description: kitchensPage.metaDescription,
    url,
    type: "website",
    images: [{ url: kitchensPage.heroImages[0].src, alt: kitchensPage.heroImages[0].alt }],
  },
}

export default function Page() {
  return <LandingTemplate c={kitchensPage} />
}
