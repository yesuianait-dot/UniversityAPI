import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Хичээлийн удирдлага",
  description: "University Course Management"
};

export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
