import ListaOpere from "@/app/components/ListaOpere";
import { opereStarWars } from "@/app/lib/opere";

export default function LotrPage() {

    return (
        <section className="p-5 mx-auto text-center">
            <h1 className="text-2xl font-bold ">Star Wars franchise</h1>

            <ListaOpere opere={opereStarWars} />

        </section>
    )
}