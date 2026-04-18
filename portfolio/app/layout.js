import { Open_Sans } from "next/font/google";
import "./globals.css";
import TopLoader from "./components/TopLoader";
import { LanguageProvider } from "./context/LanguageContext";
import LanguageToggle from "./components/LanguageToggle";
import { LoaderProvider } from '@/app/context/LoaderContext';
import ClientEffects from "./components/ClientEffects";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

// ✅ correct Next.js way
export const metadata = {
  title: "aziz.kr / portfolio",
};

export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <body 
        className={`${openSans.variable} antialiased container mx-auto sm:w-[712px] px-6 sm:px-0`}
      >
        <LoaderProvider>
        <LanguageProvider>
          <TopLoader /> 
          <LanguageToggle />
            <ClientEffects />
          {children}
        </LanguageProvider>
        </LoaderProvider>
       
      </body>
    </html>
  );
}