"use client";

import { useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { WeddingApp } from "@/components/wedding-app";

export function AuthGate() {
  const supabase = useMemo(() => createClient(), []);
  const [session, setSession] = useState<Session | null>(null);
  const [workspaceId, setWorkspaceId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (!data.session) setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
      if (!next) { setWorkspaceId(null); setLoading(false); }
    });
    return () => data.subscription.unsubscribe();
  }, [supabase]);

  useEffect(() => {
    if (!session?.user) return;
    let active = true;
    async function prepareWorkspace() {
      setLoading(true);
      setError("");
      const user = session!.user;
      await supabase.from("profiles").upsert({ id: user.id, display_name: user.email?.split("@")[0] ?? "Owner" });
      const membership = await supabase.from("workspace_members").select("workspace_id").eq("user_id", user.id).limit(1).maybeSingle();
      let id = membership.data?.workspace_id as string | undefined;
      if (!id) {
        id = crypto.randomUUID();
        const workspace = await supabase.from("workspaces").insert({ id, name: "Project Bali", destination: "Bali, Indonesia", created_by: user.id });
        if (workspace.error) throw workspace.error;
        const member = await supabase.from("workspace_members").insert({ workspace_id: id, user_id: user.id, role: "owner" });
        if (member.error) throw member.error;
      }
      if (active) { setWorkspaceId(id); setLoading(false); }
    }
    prepareWorkspace().catch((cause: unknown) => {
      if (active) { setError(cause instanceof Error ? cause.message : "Could not prepare your workspace."); setLoading(false); }
    });
    return () => { active = false; };
  }, [session, supabase]);

  if (loading) return <AuthShell title="Preparing your private workspace…" />;
  if (!session) return <SignIn />;
  if (error || !workspaceId) return <AuthShell title="Workspace setup needs attention" message={error} action={<button className="btn" onClick={() => location.reload()}>Try again</button>} />;
  return <WeddingApp workspaceId={workspaceId} userEmail={session.user.email ?? "Owner"} onSignOut={() => supabase.auth.signOut()} />;
}

function SignIn() {
  const supabase = useMemo(() => createClient(), []);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setMessage("");
    const result = mode === "signin" ? await supabase.auth.signInWithPassword({ email, password }) : await supabase.auth.signUp({ email, password });
    setBusy(false);
    if (result.error) setMessage(result.error.message);
    else if (mode === "signup" && !result.data.session) setMessage("Check your inbox to confirm your email, then sign in.");
  }
  return <div className="auth-page"><div className="auth-card"><div className="brand-mark">PB</div><div className="eyebrow">Private planning workspace</div><h1>{mode === "signin" ? "Welcome back" : "Create your account"}</h1><p>Sign in to keep your wedding plans securely synced across devices.</p><form onSubmit={submit}><div className="field"><label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></div><div className="field"><label>Password</label><input type="password" minLength={8} value={password} onChange={e => setPassword(e.target.value)} required /></div>{message && <div className="auth-message">{message}</div>}<button className="btn" disabled={busy}>{busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}</button></form><button className="text-btn" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setMessage(""); }}>{mode === "signin" ? "New here? Create an account" : "Already have an account? Sign in"}</button></div></div>;
}

function AuthShell({ title, message, action }: { title: string; message?: string; action?: React.ReactNode }) {
  return <div className="auth-page"><div className="auth-card"><div className="brand-mark">PB</div><h1>{title}</h1>{message && <p>{message}</p>}{action}</div></div>;
}
