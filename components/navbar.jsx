'use client';
import Link from "next/link";
import { useState } from "react";
import { Menu, X, UserRound, LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useRouter } from "next/navigation";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useCurrentUser();
  const router = useRouter();
  const dashboard = user ? `/dashboard/${user.role}` : "/signin";
  async function logout() { await authClient.signOut(); router.push("/"); router.refresh(); }
  return <header className="sticky top-0 z-40 border-b border-orange-100 bg-[#fffaf4]/95 backdrop-blur">
    <div className="container-page flex h-[76px] items-center justify-between">
      <Link href="/" className="flex items-center gap-2 text-2xl font-black tracking-tight"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-pizza-red text-white">P</span>Pizza<span className="text-pizza-red">Hub.</span></Link>
      <nav className="hidden items-center gap-8 text-sm font-semibold md:flex"><Link href="/">Home</Link><Link href="/menu">Browse Menu</Link>{user && <Link href={dashboard}>Dashboard</Link>}</nav>
      <div className="hidden items-center gap-3 md:flex">{user ? <><Link href="/dashboard/profile" className="btn-secondary"><UserRound size={16}/>{user.name || "My account"}</Link><button onClick={logout} className="btn-primary"><LogOut size={16}/> Logout</button></> : <><Link href="/signin" className="font-bold">Sign In</Link><Link href="/signup" className="btn-primary">Get Started</Link></>}</div>
      <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <div className="container-page flex flex-col gap-4 border-t py-5 md:hidden"><Link onClick={()=>setOpen(false)} href="/">Home</Link><Link onClick={()=>setOpen(false)} href="/menu">Browse Menu</Link>{user ? <><Link href={dashboard}>Dashboard</Link><button onClick={logout} className="text-left">Logout</button></> : <><Link href="/signin">Sign In</Link><Link href="/signup">Sign Up</Link></>}</div>}
  </header>;
}
