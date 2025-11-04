import { Metadata } from "next";
import { Toaster } from "sonner";

import { Providers as WalletProvider } from "@/app/provider"
import { Navbar } from "@/components/custom/navbar";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://biforst-assistant.vercel.app"),
  title: "Bifrost Assistant",
  description: "AI-powered chatbot for the bifrost protocol",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <WalletProvider>
            <Toaster position="top-center" />
            <Navbar />
            {children}
        </WalletProvider>  
      </body>
    </html>
  );
}