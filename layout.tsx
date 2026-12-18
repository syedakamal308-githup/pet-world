import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Pet Station — A happier, healthier life for every pet", description: "A thoughtful home for your pet's care, wellness and everyday moments." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
