import { Hind_Siliguri, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { Toaster } from "react-hot-toast";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});


const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-hind-siliguri',
});

export const metadata = {
  title: "Tiles Gallery | Saiful Islam",
  description: "Modern tiles collection management",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="bn"
      data-theme=""
      suppressHydrationWarning
      className={`${poppins.variable} ${hindSiliguri.variable}`}
    >
      <body className={`${poppins.className} antialiased min-h-screen flex flex-col`} suppressHydrationWarning={true}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}