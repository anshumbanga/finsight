import Link from "next/link";
import { Logo } from "@/components/Logo";
const rows = [["Salary", "+ ₹85,000", "Income"], ["Rent", "− ₹22,000", "Housing"], ["Swiggy", "− ₹640", "Food & Dining"], ["Uber", "− ₹310", "Transportation"]];
const sections: [string, string, [string, string][]][] = [
  ["features", "What FinSight will do", [["Import statements", "CSV and Excel files with column mapping and validation."], ["See spending", "Charts by category, month and day."], ["Plan budgets", "Limits per category with warnings."]]],
  ["how", "How it works", [["1. Upload", "Add your bank export."], ["2. Review", "Check columns and fix flagged rows."], ["3. Understand", "Read your dashboard and reports."]]],
  ["benefits", "Why use it", [["Less manual work", "Transactions are categorised for you."], ["Clear totals", "Transfers are kept out of income and spending."], ["Catch repeats", "Likely subscriptions are pointed out."]]],
  ["privacy", "Privacy and security (planned)", [["Your records only", "Database rules will limit each user to their own data."], ["Keys stay on the server", "No secret keys in the browser."], ["You can delete", "Remove datasets whenever you like."]]],
];
export default function Home() {
  return (<div className="mx-auto max-w-5xl px-5">
    <nav className="flex items-center justify-between py-5"><Logo />
      <div className="flex gap-5 text-sm"><a href="#features" className="hidden sm:inline">Features</a><a href="#privacy" className="hidden sm:inline">Privacy</a><Link href="/login">Log in</Link></div></nav>
    <header className="grid items-center gap-10 py-14 md:grid-cols-2">
      <div><h1 className="text-4xl font-bold tracking-tight md:text-5xl">Take Control of Your Money. Understand Every Transaction.</h1>
        <p className="my-6 text-lg text-muted">Turn a bank statement into a clear picture of what you earn, spend and save.</p>
        <Link href="/signup" className="btn">Get Started</Link></div>
      <figure className="card"><figcaption className="mb-3 text-sm text-muted">Dashboard preview, sample data</figcaption>
        {rows.map(([n, a, c]) => <div key={n} className="flex justify-between border-t border-line py-3"><div>{n}<div className="text-sm text-muted">{c}</div></div><span className={a.startsWith("+") ? "font-semibold text-brand" : "font-semibold"}>{a}</span></div>)}
      </figure>
    </header>
    {sections.map(([id, title, items]) => <section key={id} id={id} className="py-10"><h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <div className="grid gap-4 md:grid-cols-3">{items.map(([h, p]) => <div key={h} className="card"><h3 className="font-semibold">{h}</h3><p className="mt-1 text-muted">{p}</p></div>)}</div></section>)}
    <footer className="border-t border-line py-8 text-sm text-muted">FinSight. Not investment advice.</footer>
  </div>);
}
