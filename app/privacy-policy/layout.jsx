export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

// 3. AGGRESSIVE SEO METADATA
export const metadata = {
  metadataBase: new URL("https://yourdomain.com"),
  title: {
    default: "Secure Snippets | Zero-Knowledge Encrypted Pastebin",
    template: "%s | Secure Snippets",
  },
  description:
    "Share sensitive code and text with military-grade AES-256-GCM encryption. Zero-knowledge architecture, hardware-level TTL deletion, and complete ephemerality.",
  keywords: [
    "encrypted pastebin",
    "secure snippets",
    "AES-256-GCM",
    "ephemeral messaging",
    "zero knowledge code sharing",
    "secure text sharing",
    "Argon2id hashing",
  ],
  authors: [{ name: "Your Team Name" }],
  creator: "Your Brand",
  publisher: "Your Brand",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourdomain.com",
    title: "Secure Snippets | Zero-Knowledge Pastebin",
    description: "Military-grade AES-256-GCM encrypted snippet sharing. We cannot read your data.",
    siteName: "Secure Snippets",
    images: [
      {
        url: "/og-image.png", // ⚠️ Ensure you place an absolute 1200x630 image in your /public folder
        width: 1200,
        height: 630,
        alt: "Secure Snippets Platform Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Secure Snippets | Absolute Privacy",
    description: "Share sensitive code with AES-256 encryption. Auto-deleting. Zero logs.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  // 4. STRUCTURED DATA (JSON-LD) FOR GOOGLE RICH RESULTS
  // This tells search engines exactly what kind of software this is.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Secure Snippets",
    url: "https://yourdomain.com",
    description: "Zero-knowledge, AES-256-GCM encrypted application for sharing sensitive text.",
    applicationCategory: "SecurityApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <main className="flex-1 flex flex-col relative z-10 w-full overflow-x-hidden">{children}</main>
  );
}
