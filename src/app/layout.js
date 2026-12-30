import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import AppPopup from "@/components/AppPopup";
import LoginBox from "@/components/LoginBox";
import OngoingBar from "@/components/OngoingBar";
import SiteHeader from "@/components/SiteHeader";
import VideoCall from "@/components/VideoCall";
import { blogCategories, getArticles } from "@/lib/articles";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://healthko.in"),
  title: "Healthko | Quick Doctor at your Doorstep",
  description: "Experience the fastest medical care. Get a doctor at home in about 20 minutes with HealthKo, 24/7 in Delhi NCR.",
  keywords: ["doctor delivery", "quick healthcare", "healthko", "doctor at home", "healthcare on demand"],
};

export default async function RootLayout({ children }) {
  const blogMenu = blogCategories(await getArticles()).slice(0, 8);
  return (
    <html lang="en">
      <head>
        {/* Fonts used across all pages (was loaded only on the home page before). */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:ital,wght@0,400;0,600;0,700;0,800;1,400;1,700&family=DM+Sans:wght@300;400;500;600;700;800&display=swap"
        />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} antialiased`}
      >
        <SiteHeader blogMenu={blogMenu} />
        {children}
        <LoginBox />
        <AppPopup />
        <OngoingBar />
        <VideoCall />
      </body>
    </html>
  );
}
