import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prepwise — AI Study Tutor for Exam Prep",
  description:
    "Free AI-powered study platform for JAMB, WAEC, IELTS, SAT, A-Levels and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ backgroundColor: "#07070f" }}>
      <body>
        <div className="bg-effects">
          <div className="bg-grid" />
          <div className="bg-orb bg-orb-1" />
          <div className="bg-orb bg-orb-2" />
          <div className="bg-orb bg-orb-3" />
        </div>
        <div className="page-wrapper">{children}</div>
      </body>
    </html>
  );
}
