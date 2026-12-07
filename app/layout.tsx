import type { Metadata } from "next";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "./globals.css";
import "./studio-sections.css";

export const metadata: Metadata = {
  title: "Retro Interior Company — Old soul. New rooms.",
  description: "Retro Interior Company designs residential, hospitality, and creative spaces with memory, color, and modern comfort.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(() => {
          if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
          const classes = document.documentElement.classList;
          classes.add('motion-preflight');
          if (!location.hash && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') classes.add('motion-boot');
          setTimeout(() => classes.remove('motion-preflight', 'motion-boot'), 8000);
        })();` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
