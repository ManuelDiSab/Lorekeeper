import ListaOpere from "@/app/components/ListaOpere"
import { Franchise, getFranchiseBySlug } from "@/app/lib/franchise"
import { getFilm } from "@/app/lib/tmdb"
import { Metadata } from "next"
import { notFound } from "next/navigation"

type FranchisePageProps = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: FranchisePageProps): Promise<Metadata> {
    const { slug } = await params
    const trovato = getFranchiseBySlug(slug)
    if (trovato === undefined) return { title: "Franchise non trovato" }
    return { title: trovato.nome }
}

export default async function FranchisePage({ params }: FranchisePageProps) {
    const { slug } = await params
    const trovato: Franchise | undefined = getFranchiseBySlug(slug)
    if (!trovato) {
        notFound()
    }

    const res = await getFilm(121)


    return (
        <section className="mx-auto p-5 text-center">
            <h1 className="text-2xl font-bold">{res.title}</h1>
            <ListaOpere opere={trovato.opere} />
        </section>
    )
}