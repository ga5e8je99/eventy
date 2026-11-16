import "../globals.css";
import "../App.css";
import ClientProviders from "../Components/ClientProviders";

export const metadata = {
  title: "Eventy",
  description: "Eventy Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
