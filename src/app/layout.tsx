import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "소비요정 🧚 | 예산 맞춤 추천",
  description:
    "예산을 입력하면 가장 만족감 높은 상품을 추천해주는 소비요정!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased min-h-screen">
        <main className="mx-auto max-w-mobile min-h-screen">{children}</main>
      </body>
    </html>
  );
}
