import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakarta.variable}>

      <body>
              <div className="mx-auto max-w-[1440px] border-l-2 border-r-2 border-[#ececec] fixed-border">
      </div>
        <Header/>
        {children}
      </body>
    </html>
  );
}
