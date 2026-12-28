"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Logo } from "./Logo";
export function AuthForm({ signup = false }: { signup?: boolean }) {
  const [msg, setMsg] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (signup && f.get("password") !== f.get("confirm")) return setMsg("Passwords don’t match.");
    setMsg("Accounts aren’t connected yet, so nothing was sent or saved.");
  }
  const fields = [...(signup ? [["name", "Full name", "text"]] : []), ["email", "Email", "email"], ["password", "Password", "password"], ...(signup ? [["confirm", "Confirm password", "password"]] : [])];
  return (<main className="mx-auto max-w-sm px-5 py-16"><Logo />
    <form onSubmit={submit} className="card mt-5 space-y-4">
      <h1 className="text-2xl font-bold">{signup ? "Create your account" : "Log in"}</h1>
      {fields.map(([n, l, t]) => <label key={n} className="block text-sm">{l}<input name={n} type={t} required minLength={signup && t === "password" ? 8 : undefined} className="mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2" /></label>)}
      {signup && <p className="text-sm text-muted">Use at least 8 characters.</p>}
      <button className="btn w-full">{signup ? "Create account" : "Log in"}</button>
      <p role="status" className="text-sm">{msg}</p>
      <p className="text-sm"><Link href={signup ? "/login" : "/signup"} className="text-brand underline">{signup ? "Log in instead" : "Create an account"}</Link></p>
      <p className="text-sm"><Link href="/dashboard" className="underline">View the dashboard without an account</Link></p>
    </form></main>);
}
