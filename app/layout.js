import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "LetsPost Blog",
  description: "A simple blog with JWT auth"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
