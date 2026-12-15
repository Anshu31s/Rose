import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The language of love",
  description:
    "A peony-rose made only of sentences that mean “I love you”, in 117 languages. ~22,000 sentences bloom above a black mirror. Drag to orbit, scroll to zoom, press R to replay.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
