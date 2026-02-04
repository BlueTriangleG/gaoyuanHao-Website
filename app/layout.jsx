import Script from "next/script";
import "./globals.css";

export const metadata = {
  title: {
    default: "Gaoyuanhao",
    template: "%s | Gaoyuanhao",
  },
  description:
    "Personal site for Gaoyuan Hao: software engineering, projects, and artwork.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="is-preload">
        {children}
        <Script src="/assets/js/jquery.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/jquery.scrollex.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/jquery.scrolly.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/browser.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/breakpoints.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/util.js" strategy="afterInteractive" />
        <Script src="/assets/js/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
