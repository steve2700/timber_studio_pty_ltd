import type { Metadata } from "next"
import { LandingTemplate } from "@/components/landing/landing-template"
import { tvWallsPage } from "@/lib/landing-content"

const url = `https://www.timberstudio.co.za/lp/${tvWallsPage.slug}`

export const metadata: Metadata = {
  title: { absolute: tvWallsPage.metaTitle },
  description: tvWallsPage.metaDescription,
  // Ad-only page: keep it out of Google search results. Remove this line if you
  // ever want it indexed.
  robots: { index: false, follow: true },
  alternates: { canonical: url },
  openGraph: {
    title: tvWallsPage.metaTitle,
    description: tvWallsPage.metaDescription,
    url,
    type: "website",
    images: [{ url: tvWallsPage.heroImages[0].src, alt: tvWallsPage.heroImages[0].alt }],
  },
}

export default function Page() {
  return <LandingTemplate c={tvWallsPage} />
}
