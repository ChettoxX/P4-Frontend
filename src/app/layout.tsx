import Navbar from "./components/barradenavegacion";
import "./globals.css";

export const metadata = {
  title: "NebrijaSocial - Práctica 4",
  description: "Red social desarrollada para la práctica 4",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main
          style={{
            padding: "24px",
            minHeight: "calc(100vh - 64px)",
            maxWidth: "960px",
            margin: "0 auto",
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}