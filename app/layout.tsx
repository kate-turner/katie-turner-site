import "./globals.css";
import { Poppins, IBM_Plex_Sans } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex",
  display: "swap",
});

export const metadata = {
  title: "Frontend Engineering & Consulting",
  description:
    "Frontend engineering, geospatial interfaces, and consulting for modern teams and small businesses.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${ibmPlexSans.variable}`}>
      <body className="bg-[#F7F4EF] text-[#2E2E2E] antialiased font-body">
        {children}
      </body>
    </html>
  );
}