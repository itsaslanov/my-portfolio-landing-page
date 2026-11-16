import { Inter, Open_Sans } from "next/font/google";
import "./globals.css";
import TopLoader from "./components/TopLoader";
import IntroLoader, { INTRO_SCRIPT } from "./components/IntroLoader";
import { LanguageProvider } from "./context/LanguageContext";
import { LoaderProvider } from '@/app/context/LoaderContext';
import ClientEffects from "./components/ClientEffects";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

// Only for the loading screen's counter (light weights).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["200", "300"],
});

export const metadata = {
  title: "OAZIZ.CC / PORTFOLIO",
  icons: {
    icon: [
      {
        url: "/icon.png",
        sizes: "4x4",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: INTRO_SCRIPT sets data-intro attributes on
    // <html> before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body
        className={`${openSans.variable} ${inter.variable} antialiased`}
      >
        <IntroLoader />
        <div className="site-grid-background" aria-hidden="true" />
        {/* intro-page: fades/slides in as the loading screen leaves (globals.css). */}
        <div className="intro-page relative z-10">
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
