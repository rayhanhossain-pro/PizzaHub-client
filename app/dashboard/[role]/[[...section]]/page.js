import { DashboardContent } from "@/components/dashboard-content";
export default async function DashboardPage({params}) { const {role,section}=await params; return <DashboardContent role={role} section={section||[]}/>; }
