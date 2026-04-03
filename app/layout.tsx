import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MenuCost — Restaurant Inventory & Food Cost Tracker",
  description: "Track ingredients, cost recipes, and monitor food cost percentage in real time. Built for independent restaurants, food trucks, and cafes. Starting at $49/month.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en"><body className={inter.className}>{children}</body></html>
    </ClerkProvider>
  );
}
