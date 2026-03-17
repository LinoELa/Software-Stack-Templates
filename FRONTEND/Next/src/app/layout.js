import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata = {
  title: "Next Starter | Signal Deck",
  description: "App Router starter with a bold landing page, studio workspace, and route handlers."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <SiteHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
