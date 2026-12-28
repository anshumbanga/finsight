import { notFound } from "next/navigation";
import { nav } from "@/components/nav";
export default async function Page({ params }: { params: Promise<{ section?: string[] }> }) {
  const slug = (await params).section?.join("/") ?? "";
  const item = nav.find(n => n.slug === slug);
  if (!item) notFound();
  return (<div className="card py-16 text-center">
    <item.icon className="mx-auto mb-3 text-brand" />
    <p className="font-semibold">{slug ? `${item.label} isn’t built yet` : "No transactions yet"}</p>
    <p className="mt-1 text-muted">It arrives in a later milestone.</p>
  </div>);
}
