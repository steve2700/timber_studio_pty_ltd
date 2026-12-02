import type { Metadata } from "next"
import { LandingTemplate } from "@/components/landing/landing-template"
import { doorsPage } from "@/lib/landing-content"

const url = `https://www.timberstudio.co.za/lp/${doorsPage.slug}`

export const metadata: Metadata = {
  title: { absolute: doorsPage.metaTitle },
  description: doorsPage.metaDescription,
  // Ad-only page: keep it out of Google search results. Remove this line if you
  // ever want it indexed.
  robots: { index: false, follow: true },
  alternates: { canonical: url },
  openGraph: {
    title: doorsPage.metaTitle,
    description: doorsPage.metaDescription,
    url,
    type: "website",
    images: [{ url: doorsPage.heroImages[0].src, alt: doorsPage.heroImages[0].alt }],
  },
}

export default function Page() {
  return <LandingTemplate c={doorsPage} />
}
