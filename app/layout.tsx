import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ghost Dependency Scanner — Find unused packages draining CI/CD time",
  description: "Scan your codebase to identify unused npm/pip packages slowing down builds and deployments. Get detailed reports and cleanup scripts."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6a06b211-6e4c-43a5-a3c5-62828b54fc78"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
