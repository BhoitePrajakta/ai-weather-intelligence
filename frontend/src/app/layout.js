import "./globals.css";

export const metadata = {
  title: "AI Weather Intelligence System",
  description: "AI-powered weather analysis and forecasting",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
