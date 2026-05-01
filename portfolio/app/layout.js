import { Open_Sans } from "next/font/google";
import "./globals.css";
import TopLoader from "./components/TopLoader";
import { LanguageProvider } from "./context/LanguageContext";
import { PortfolioDataProvider } from "./context/PortfolioDataContext";
import { LoaderProvider } from '@/app/context/LoaderContext';
import ClientEffects from "./components/ClientEffects";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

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
            <PortfolioDataProvider>
              <ClientEffects />
              {children}
            </PortfolioDataProvider>
          </LanguageProvider>
        </LoaderProvider>
      </body>
    </html>
  );
}
