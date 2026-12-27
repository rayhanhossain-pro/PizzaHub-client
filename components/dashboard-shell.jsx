'use client';
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { LayoutDashboard, Pizza, ClipboardList, Users, Receipt, CreditCard, UserRound, PlusCircle, LogOut, ArrowLeft } from "lucide-react";
import { RequireAuth } from "@/components/require-auth";
import { authClient } from "@/lib/auth-client";
const navs={
 vendor:[["Overview","/dashboard/vendor",LayoutDashboard],["My Menu Items","/dashboard/vendor/menu",Pizza],["Add Menu Item","/dashboard/vendor/add",PlusCircle],["Customer Orders","/dashboard/vendor/orders",ClipboardList],["Subscription","/dashboard/vendor/subscription",CreditCard],["Profile Settings","/dashboard/vendor/profile",UserRound]],
 customer:[["Overview","/dashboard/customer",LayoutDashboard],["My Orders","/dashboard/customer/orders",ClipboardList],["Profile Settings","/dashboard/customer/profile",UserRound]],
 admin:[["Overview","/dashboard/admin",LayoutDashboard],["Manage Users","/dashboard/admin/users",Users],["Manage Menu Items","/dashboard/admin/menu",Pizza],["Transactions","/dashboard/admin/transactions",Receipt],["Profile Settings","/dashboard/admin/profile",UserRound]]
};
export function DashboardShell({role,children}) {
 const path=usePathname();const router=useRouter();
 return <RequireAuth roles={["vendor","customer","admin"]}><div className="min-h-screen bg-[#fffaf4] md:flex"><aside className="w-full border-r border-orange-100 bg-white p-5 md:sticky md:top-0 md:h-screen md:w-[270px]"><Link href="/" className="text-xl font-black">Pizza<span className="text-pizza-red">Hub.</span></Link><p className="muted mt-1 text-xs uppercase tracking-widest">{role} workspace</p><nav className="mt-8 grid gap-2">{(navs[role]||[]).map(([label,url,Icon])=><Link key={url} href={url} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${path===url?"bg-orange-100 text-pizza-red":"text-stone-600 hover:bg-orange-50"}`}><Icon size={18}/>{label}</Link>)}</nav><div className="mt-8 flex gap-2 border-t border-orange-100 pt-5"><Link href="/" className="btn-secondary flex-1 text-sm"><ArrowLeft size={15}/> Website</Link><button onClick={async()=>{await authClient.signOut();router.push("/");}} className="btn-secondary" title="Sign out"><LogOut size={16}/></button></div></aside><main className="min-w-0 flex-1 p-5 md:p-10"><div className="mx-auto max-w-6xl">{children}</div></main></div></RequireAuth>;
}
