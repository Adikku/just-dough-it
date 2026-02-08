import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Just Dough It – Pizza Dough Calculator",
  description: "Mobile-first pizza dough calculator with baker's percentages",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-dvh">
        {children}
      </body>
    </html>
  );
}
