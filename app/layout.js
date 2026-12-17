
import "./globals.css";

export const metadata = {
  title: "École Belazzoug | Education & Services",
  description:
    "École Belazzoug - Centre de langues, formations professionnelles et accompagnement international à Bordj Bou Arréridj.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
