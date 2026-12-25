import FormVoto from "@/app/components/FormVoto";
import ListaOpere from "@/app/components/ListaOpere";
import { opereLotr } from "@/app/lib/opere";


export default function LotrPage() {

    return (
        <section className="p-5 mx-auto text-center">
            <h1 className="text-2xl font-bold ">Lotr franchise</h1>
            <FormVoto></FormVoto>
            <ListaOpere opere={opereLotr} />
        </section>
    )
}