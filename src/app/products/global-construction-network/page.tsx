import type { Metadata } from "next";
import { Instrument_Sans, Manrope } from "next/font/google";
import Link from "next/link";

import { NexusPavilionLogo } from "@/components/branding/nexus-pavilion-logo";
import styles from "@/components/corporate/corporate-about.module.css";
import { corporateSocialProfiles } from "@/components/corporate/corporate-social-profiles";
import productStyles from "../intelligent-procurement/product.module.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-corporate-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-corporate-body",
  display: "swap",
});

const canonical = "https://nexuspavilion.com/products/global-construction-network";
const description =
  "Explore Global Construction Network by Nexus Pavilion Inc. Find construction manufacturers, review product evidence and compare materials for your project.";

export const metadata: Metadata = {
  title: { absolute: "Global Construction Network | Nexus Pavilion Inc." },
  description,
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Global Construction Network",
    description,
    url: canonical,
    type: "website",
    siteName: "Nexus Pavilion Inc.",
    images: [{ url: "/corporate/global-construction-network/platform-preview.webp", width: 1264, height: 993, alt: "Global Construction Network discovery gateways" }],
  },
  twitter: { card: "summary_large_image", title: "Global Construction Network", description, images: ["/corporate/global-construction-network/platform-preview.webp"] },
};

const graph = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": canonical + "#webpage",
  url: canonical,
  name: "Global Construction Network",
  description,
  publisher: {
    "@type": "Organization",
    "@id": "https://nexuspavilion.com/#organization",
    name: "Nexus Pavilion Inc.",
    url: "https://nexuspavilion.com/",
  },
  about: {
    "@type": "WebSite",
    "@id": "https://network.nexuspavilion.com/#website",
    name: "Global Construction Network",
    url: "https://network.nexuspavilion.com/",
  },
};

export default function NetworkOverview() {
  return (
    <main className={`${styles.page} ${instrumentSans.variable} ${manrope.variable}`}>
      <div className={styles.architecture} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className={styles.shell}>
        <header className={styles.header}>
          <Link
            href="/"
            className={styles.brand}
            aria-label="Nexus Pavilion Inc. corporate home"
          >
            <span className={styles.brandReturn} aria-hidden="true">
              ←
            </span>
            <NexusPavilionLogo variant="icon" size={42} priority />
            <span>Nexus Pavilion Inc.</span>
          </Link>
          <span className={styles.chapter}>PRODUCT / 02</span>
        </header>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
        <section className={styles.introduction} aria-labelledby="network-heading">
          <p className={styles.eyebrow}>Nexus Pavilion Inc. / Construction intelligence</p>
          <h1 id="network-heading">Global Construction Network</h1>
          <div className={styles.introductionCopy}>
            <p>
              Global Construction Network helps architects, specifiers and construction buyers
              find manufacturers and compare building products using published technical evidence.
            </p>
            <p>
              For a glazing specification, start with the{" "}
              <a href="https://network.nexuspavilion.com/explore/technologies/compare/bird-friendly-architectural-glass/">bird-friendly glass comparison</a>.
              Check the pattern, surface and daylight limitations against the manufacturer’s
              documentation before shortlisting a system.
            </p>
            <p>
              Use the <a href="https://network.nexuspavilion.com/explore/products/">product directory</a>{" "}
              to research options and the <a href="https://network.nexuspavilion.com/explore/companies/">company directory</a>{" "}
              to identify manufacturers. For quotation requests and supplier evaluation,
              explore <Link href="/products/intelligent-procurement">Intelligent Procurement</Link>.
            </p>
          </div>
          <div className={productStyles.heroActions}>
            <a href="https://network.nexuspavilion.com/">Explore Global Construction Network</a>
            <Link href="/contact">Contact Nexus Pavilion</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
