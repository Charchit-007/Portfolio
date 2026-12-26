import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "./globals.css";

const title = "Charchit Suthar | Backend Developer";
const description =
  "Backend developer based in Mumbai. I design APIs, tune databases and connect systems, from email sync to AI assistants. I can build the frontend too, so features ship end to end.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
