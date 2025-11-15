import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "Netflix Clone",
};

export default function RootLayout({ children }: any) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <Header />
        {children}
      </body>
    </html>
  );
}
