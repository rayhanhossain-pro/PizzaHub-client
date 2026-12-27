import "./globals.css";
import { Providers } from "@/components/providers";
export const metadata = { title: "PizzaHub — Fresh pizza, delivered", description: "Discover local pizza shops and order your favourites with PizzaHub." };
export default function RootLayout({ children }) {
  return <html lang="en"><body><Providers>{children}</Providers></body></html>;
}
