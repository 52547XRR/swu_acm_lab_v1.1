import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ErrorBoundary from "./error-boundary";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ACM Website",
  description: "ACM Team Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        {/* 预设置CSS变量，确保在服务器端渲染时就有默认值 */}
        <style dangerouslySetInnerHTML={{
          __html: `
            :root {
              --gradient-background-start: rgb(108, 0, 162);
              --gradient-background-end: rgb(0, 17, 82);
              --first-color: 18, 113, 255;
              --second-color: 221, 74, 255;
              --third-color: 100, 220, 255;
              --fourth-color: 200, 50, 50;
              --fifth-color: 180, 180, 50;
              --pointer-color: 140, 100, 255;
              --size: 80%;
              --blending-value: hard-light;
            }
          `
        }} />
      </head>
      <body className={inter.className} style={{ margin: 0, padding: 0 }}>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  );
}
