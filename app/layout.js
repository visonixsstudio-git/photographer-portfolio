import "../css/style.css";

const title = "Visonix, photography team";
const description = "Photographs of people, animals and open country by the Visonix team.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, images: "/images/ponies.jpg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" id="top" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
