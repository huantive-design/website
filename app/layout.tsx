import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/url";
import { MotionEffects } from "@/components/MotionEffects";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { MobileActions } from "@/components/MobileActions";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} | B2B Massage & Recovery Solutions`, template: "%s" },
  description: site.description,
  verification: { google: "PoGiBzXzzztqTXcRM9xwNI1dXlQbWem4-FbMYqA2JRM" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <GoogleAnalytics />
        <MotionEffects />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileActions />
        <WhatsAppButton />
      </body>
    </html>
  );
}
