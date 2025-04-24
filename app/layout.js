import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollProvider } from "@/Context_API/ScrollContext";
import AllPage from "@/components/FacebookPixels/AllPage";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Crack the LinkedIn Algorithm | Founder Masterclass",
  description: "Unlock the full potential of your LinkedIn profile by enrolling in the Ultimate LinkedIn Masterclass for Founders. Founders will learn all they need to know about creating a strong LinkedIn personal brand from this special program. Discover how to use LinkedIn SEO techniques to increase your exposure in search results, produce compelling content, and optimize your profile to draw in the proper audience. Know how LinkedIn's algorithm operates and how to take advantage of it to increase interaction and reach. Learn how to create high-quality B2B leads without running advertisements, develop authority in your niche, and discover tried-and-true methods for creating consistent LinkedIn content. This masterclass covers everything from personal branding to LinkedIn B2B sales, regardless of your level of experience or desire to expand your brand presence. Learn practical tactics, real-world insights, and the newest LinkedIn growth hacks designed for entrepreneurs and startup owners. This is the lesson you've been waiting for if you're prepared to use LinkedIn to increase your impact, generate inbound leads, and expand your company. Enroll right away to advance your brand and begin creating your LinkedIn empire!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AllPage />
        <ScrollProvider>
          <Navbar />
          {children}
          <Footer />
        </ScrollProvider>
      </body>
    </html>
  );
}
