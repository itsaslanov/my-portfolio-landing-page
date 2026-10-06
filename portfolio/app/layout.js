import { Open_Sans } from "next/font/google";
import "./globals.css";
import TopLoader from "./components/TopLoader";
import { LanguageProvider } from "./context/LanguageContext";
import { LoaderProvider } from '@/app/context/LoaderContext';
import ClientEffects from "./components/ClientEffects";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata = {
  title: "oaziz.cc / portfolio",
  icons: {
    icon: [
      {
        url: "/icon.png",
        sizes: "8x8",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} antialiased`}
      >
        <div className="site-grid-background" aria-hidden="true" />
        <div className="relative z-10">
          <LoaderProvider>
            <LanguageProvider>
              <TopLoader />
              <ClientEffects />
              {children}
            </LanguageProvider>
          </LoaderProvider>
        </div>
      </body>
    </html>
  );
}
