import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/data/company";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TECH EYES – Security Solutions | CCTV, Access Control & Networking in Thanjavur",
  description:
    "TECH EYES Security Solutions in Thiruvaiyaru, Thanjavur (613201). Expert CCTV Camera Installation, Video Door Phones, Access Control, Door Sensor Alarms, Networking & 24/7 Support. Call 99443 70705.",
  keywords: [
    "CCTV camera installation Thanjavur",
    "CCTV Thiruvaiyaru",
    "TECH EYES Security Solutions",
    "Hikvision CP Plus Dahua dealer Thanjavur",
    "Video Door Phone Thanjavur",
    "Access Control Biometric Thanjavur",
    "Door Sensor Alarm Systems",
    "Networking Solutions Thanjavur",
  ],
  openGraph: {
    title: "TECH EYES – Security Solutions | Our Security Eyes Always Watching.",
    description:
      "3D Interactive Security & Surveillance Showcase. CCTV Installation, Video Door Phone, Access Control, Alarms & Networking across Thanjavur & surrounding areas. Call 99443 70705.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "SecuritySystemInstallationService",
    name: COMPANY.fullName,
    description: `${COMPANY.tagline} CCTV Camera Installation, Video Door Phone, Access Control Systems, Door Sensor Alarms, Networking Solutions and All-Time Security Support in Thanjavur.`,
    telephone: "+91-9944370705",
    founder: {
      "@type": "Person",
      name: COMPANY.owner,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 7A, Kalyanapuram Main Road, Mohamed Bunder, Thiruvaiyaru",
      addressLocality: "Thanjavur",
      addressRegion: "Tamil Nadu",
      postalCode: "613201",
      addressCountry: "IN",
    },
    areaServed: COMPANY.coverageAreas,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#05080f] text-slate-50 selection:bg-[#00a3ff]/30 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
