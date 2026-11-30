
import type { Metadata } from "next";
import { ToastContainer } from "react-toastify";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import MyProvider from "@/src/app/_components/MyProviders/MyProvider";
import Provider from "@/src/app/_components/TanstakQu/Tanstack";
import Footer from "@/src/app/_components/ui/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FreshCart",
  description: "FreshCart Ecommerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen flex flex-col`}
      >
        <Provider>
          <MyProvider>
            <main className="flex-1">
              {children}
            </main>

            <Footer />

            <ToastContainer
              position="top-right"
              autoClose={1500}
              closeOnClick
              pauseOnHover
              theme="dark"
            />
          </MyProvider>
        </Provider>
      </body>
    </html>
  );
}
