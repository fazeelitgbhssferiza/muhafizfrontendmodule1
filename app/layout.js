// layout.js - SERVER COMPONENT
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Child Protection Directorate",
  description: "Social Welfare, Education & Women Empowerment",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </head>

      <body className="font-sans bg-gray-50 text-gray-800 flex flex-col min-h-screen overflow-x-hidden">

        {/* ✅ Sticky Wrapper for BOTH Navbar + Header */}
        <div className="sticky top-0 z-[150] w-full bg-white shadow-md">
          <Navbar />
          <Header />
        </div>

        {/* Main content */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-[50]">
          {children}
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Buttons */}
        <div className="fixed bottom-4 right-4 z-[200] flex flex-col gap-3 sm:gap-4">
          <FloatingButtons />
        </div>

      </body>
    </html>
  );
}
