import Link from "next/link";

export default function NotFound() {
    return <section className="p-5 text-center">
        <h1 className="font-bold text-2xl my-5">Questo franchise non esiste (ancora)</h1>
        <Link href='/' className="py-2 px-4 bg-amber-100 text-black rounded-2xl">Vai alla Home</Link>
    </section>
}