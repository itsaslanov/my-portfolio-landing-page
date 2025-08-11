import { ExperienceProvider } from './context/ExperienceContext'
import { Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"], // Add others if needed
  weight: ["400", "600", "700"], // Customize based on what you need
});


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} antialiased container mx-auto sm:w-[712px] px-6 sm:px-0`}

      >
        <ExperienceProvider>
          {children}
        </ExperienceProvider>
      </body>
    </html>
  );
}
