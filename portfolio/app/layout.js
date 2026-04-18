import { Open_Sans } from "next/font/google";
import "./globals.css";
import TopLoader from "./components/TopLoader";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

// ✅ correct Next.js way
export const metadata = {
  title: "Aziz.kr",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} antialiased container mx-auto sm:w-[712px] px-6 sm:px-0`}
      >
        <TopLoader />   {/* 🔥 loader injected here */}
        {children}
      </body>
    </html>
  );
}