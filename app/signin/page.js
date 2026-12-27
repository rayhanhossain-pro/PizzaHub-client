'use client';
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { SiteShell } from "@/components/site-shell";

export default function SignInPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [busy, setBusy] = useState(false);
    const router = useRouter();

    async function submit(e) {
        e.preventDefault();
        setBusy(true);

        try {
            const result = await authClient.signIn.email({
                email,
                password,
            });

            if (result.error) {
                toast.error(result.error.message || "Unable to sign in");
                return;
            }

            const session = await authClient.getSession();

            if (session.error || !session.data?.user) {
                toast.error("Unable to retrieve your session.");
                return;
            }

            const role = session.data.user.role || "customer";

            toast.success("Welcome back!");

            router.push(`/dashboard/${role}`);
            router.refresh();

        } catch (error) {
            console.error("Sign in error:", error);
            toast.error("Unable to connect to authentication server.");

        } finally {
            setBusy(false);
        }
    }

    async function google() {
        const r = await authClient.signIn.social({ provider: "google", callbackURL: window.location.origin });
        if (r.error) toast.error(r.error.message);
    }

    return (
        <SiteShell>
            <main className="container-page grid min-h-[70vh] place-items-center py-14">
                <form onSubmit={submit} className="card w-full max-w-md p-8">
                    <p className="font-bold text-pizza-red">WELCOME BACK</p>
                    <h1 className="mt-2 text-3xl font-black">Sign in to PizzaHub</h1>
                    <p className="muted mt-2">Your next delicious discovery is waiting.</p>
                    <label className="mt-7 block text-sm font-bold">
                        Email
                        <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="field mt-2" />
                    </label>
                    <label className="mt-4 block text-sm font-bold">
                        Password
                        <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="field mt-2" />
                    </label>
                    <button disabled={busy} className="btn-primary mt-6 w-full">{busy ? "Signing in…" : "Sign in"}</button>
                    <button type="button" onClick={google} className="btn-secondary mt-3 w-full">Continue with Google</button>
                    <p className="muted mt-6 text-center text-sm">New to PizzaHub? <Link href="/signup" className="font-bold text-pizza-red">Create an account</Link></p>
                </form>
            </main>
        </SiteShell>
    );
}