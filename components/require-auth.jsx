'use client';
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/hooks/use-current-user";
export function RequireAuth({ roles, children }) {
 const { user, loading } = useCurrentUser(); const router = useRouter();
 useEffect(() => { if (!loading && !user) router.replace("/signin"); else if (!loading && roles && user && !roles.includes(user.role)) router.replace(`/dashboard/${user.role}`); }, [loading,user,roles,router]);
 if (loading || !user || (roles && !roles.includes(user.role))) return <div className="grid min-h-[60vh] place-items-center"><p className="muted">Checking your secure session…</p></div>;
 return children;
}
