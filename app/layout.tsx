import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Obituary Generator",
  description: "Compose a formal obituary announcement with ease.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <h1>Obituary Announcement Generator</h1>
            <p className="subtitle">Compose a dignified, formal announcement</p>
          </header>
          <main>{children}</main>
          <footer className="footer">Built for remembrance and clarity</footer>
        </div>
      </body>
    </html>
  );
}
