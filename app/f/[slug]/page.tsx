import ListaOpere from "@/app/components/ListaOpere"
import { Franchise, getFranchiseBySlug } from "@/app/lib/franchise"
import { Opera } from "@/app/lib/opere"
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

    const opere: Opera[] = await Promise.all(
        trovato.opere.map(
            // Il map chiama subito la funzione su tutte le opere senza aspettare
            // quindi le richieste partono tutte insieme
            async (opera) => {
                if (!opera.tmdbId || opera.tipo !== 'film') return opera
                try {
                    const film = await getFilm(opera.tmdbId)
                    const annoInNumber = new Date(film.release_date).getFullYear()
                    return { ...opera, titolo: film.title, annoUscita: annoInNumber }
                } catch (err) {
                    console.error("chiamata Tmdb fallita per fil con id: " + opera.tmdbId, err)
                    return { ...opera, errorTmdb: true }
                }
            }
        )
    )



    return (
        <section className="mx-auto p-5 text-center">
            <h1 className="text-2xl font-bold">{trovato.nome}</h1>
            <ListaOpere opere={opere} />
        </section>
    )
}