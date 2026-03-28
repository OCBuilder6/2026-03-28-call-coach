import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CallCoach — AI Sales Call Intelligence",
  description:
    "Turn every sales call into a coaching opportunity. AI-powered analysis of your transcripts — scoring, insights, and personalized coaching in seconds.",
  openGraph: {
    title: "CallCoach — AI Sales Call Intelligence",
    description:
      "Turn every sales call into a coaching opportunity. Paste a transcript, get instant AI coaching.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
