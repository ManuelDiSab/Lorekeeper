import Link from "next/link";
import { franchise } from "@/app/lib/franchise";

export default function Navbar() {
    return (
        <nav
            aria-label="Navigazione principale"
            className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 backdrop-blur-md"
        >
            <Link
                href="/"
                className="text-base font-semibold text-white transition hover:text-slate-300"
            >
                Home
            </Link>
            <div className="flex items-center gap-6">
                {franchise.map((f) => (
                    <Link
                        key={f.slug}
                        href={`/f/${f.slug}`}
                        className="text-sm font-medium text-slate-300 transition hover:text-white"
                    >
                        {f.nome}
                    </Link>
                ))}
            </div>
        </nav>
    )
}