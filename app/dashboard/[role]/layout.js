import { DashboardShell } from "@/components/dashboard-shell";
export default async function Layout({children,params}) { const {role}=await params; return <DashboardShell role={role}>{children}</DashboardShell>; }
