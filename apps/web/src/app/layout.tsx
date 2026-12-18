import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter_Tight } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display face for the editorial public surface (wordmarks, section heads).
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scala Control Plane",
  description: "System administration and billing dashboard for Scala solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${interTight.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  // Public marketing routes (/, /about, /services) are
                  // force-LIGHT — see app/(public)/layout.tsx. Mirrored here
                  // pre-hydration so a stored 'dark' preference never flashes
                  // on the editorial pages. The preference stays in
                  // localStorage untouched, so admin/portal still honor it.
                  var path = window.location.pathname;
                  var isPublic = path === '/' || path === '/about' || path === '/services' || path.indexOf('/services/') === 0;
                  if (isPublic) {
                    document.documentElement.classList.remove('dark');
                    return;
                  }
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
