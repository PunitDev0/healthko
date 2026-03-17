import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: "Healthko | Quick Doctor at your Doorstep",
  description: "Experience the fastest medical care. Get a doctor home in 10 minutes with Healthko - the Zepto of Healthcare.",
  keywords: ["doctor delivery", "quick healthcare", "healthko", "10 minute doctor", "healthcare on demand"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
