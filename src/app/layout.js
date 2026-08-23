import "./globals.css";

export const metadata = {
  title: "Stygian Perfumes",
  description: "Discover the essence of Stygian.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
