'use client';
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { SiteShell } from "@/components/site-shell";
export default function SignUpPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("customer");
    const [busy, setBusy] = useState(false);
    const router = useRouter();

    async function submit(e) {
        e.preventDefault();
        if (password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
            toast.error("Password needs 6+ characters, one uppercase and one lowercase letter.");
            return;
        }
        setBusy(true);
        const result = await authClient.signUp.email({ name, email, password });
        setBusy(false);
        if (result.error) {
            toast.error(result.error.message || "Registration failed");
            return;
        }
        toast.success(role === "vendor" ? "Account created as a customer. Ask an administrator to grant vendor access." : "Account created successfully.");
        router.push("/");
    }

    async function google() {
        const r = await authClient.signIn.social({ provider: "google", callbackURL: window.location.origin });
        if (r.error) toast.error(r.error.message);
    }

    return (
        <SiteShell>
            <main className="container-page grid min-h-[70vh] place-items-center py-14">
                <form onSubmit={submit} className="card w-full max-w-md p-8">
                    <p className="font-bold text-pizza-red">JOIN THE TABLE</p>
                    <h1 className="mt-2 text-3xl font-black">Create your account</h1>
                    <p className="muted mt-2">Start discovering local pizza shops.</p>
                    <label className="mt-6 block text-sm font-bold">Full name<input required value={name} onChange={e => setName(e.target.value)} className="field mt-2" /></label>
                    <label className="mt-4 block text-sm font-bold">Email<input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="field mt-2" /></label>
                    <label className="mt-4 block text-sm font-bold">Password<input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="field mt-2" /></label>
                    <label className="mt-4 block text-sm font-bold">Account role<select className="field mt-2" value={role} onChange={e => setRole(e.target.value)}><option value="customer">Customer</option><option value="vendor">Vendor (Restaurant Owner)</option></select></label>
                    <p className="muted mt-2 text-xs">The provided backend intentionally prevents public role assignment. New registrations are created as customers; vendor access must be granted securely by an administrator.</p>
                    <button disabled={busy} className="btn-primary mt-6 w-full">{busy ? "Creating…" : "Create account"}</button>
                    <button type="button" onClick={google} className="btn-secondary mt-3 w-full">Continue with Google</button>
                    <p className="muted mt-6 text-center text-sm">Already registered? <Link href="/signin" className="font-bold text-pizza-red">Sign in</Link></p>
                </form>
            </main>
        </SiteShell>
    );
}
