import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
export function SiteShell({ children }) { return <><Navbar/>{children}<Footer/></>; }
