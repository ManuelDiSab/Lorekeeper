import ListaOpere from "@/app/components/ListaOpere"
import { Franchise, franchise } from "@/app/lib/franchise"

type FranchisePageProps = {
    params: Promise<{ slug: string }>
}

export default async function FranchisePage({ params }: FranchisePageProps) {
    const { slug } = await params
    await new Promise((resolve) => setTimeout(resolve, 2000))
    const trovato: Franchise | undefined = franchise.find(
        (f) => f.slug === slug
    )

    if (!trovato) {
        return <p className="p-5 text-center">Franchise non trovato</p>
    }

    return (
        <section className="mx-auto p-5 text-center">
            <h1 className="text-2xl font-bold">{trovato.nome}</h1>
            <ListaOpere opere={trovato.opere} />
        </section>
    )
}