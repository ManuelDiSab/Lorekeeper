"use client"

import { useEffect, useState } from "react"
import { Opera } from "@/app/lib/opere"
import BottoneOrdine from "@/app/components/BottoneOrdine"
import OperaCard from "@/app/components/OperaCard"

type ListaOpereProps = { opere: Opera[] }

export default function ListaOpere({ opere }: ListaOpereProps) {
    const [ordine, setOrdine] = useState<"uscita" | "cronologico">("uscita")

    const [lista, setLista] = useState<Opera[]>(opere)

    function segnaComeFinito(id: string) {
        setLista(
            lista.map(
                (o) => {
                    if (o.id === id) return { ...o, stato: 'finito' }
                    else return o
                })
        )
    }

    function handleOrdine() {
        setOrdine(ordine === 'cronologico' ? 'uscita' : 'cronologico')
    }

    const valide = lista.filter((o) => o.stato !== "saltato");
    const finite = valide.filter((o) => o.stato === "finito");

    const percentuale = valide.length === 0 ? 0 : Math.round((finite.length / valide.length) * 100);

    useEffect(() => {
        document.title = `Lorekeeper ${percentuale}%`;
    }, [percentuale]);
    const ordinate: Opera[] = [...lista].sort((a, b) => {
        if (ordine === 'cronologico') {
            return a.ordineCronologico - b.ordineCronologico
        }
        return a.annoUscita - b.annoUscita
    })

    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape') {
                setOrdine(ordine === 'cronologico' ? 'uscita' : 'cronologico')
            }
        }

        document.addEventListener("keydown", handleKeyDown)

        return () => {
            document.removeEventListener("keydown", handleKeyDown)
        }
    }, [ordine])

    return (
        <>
            <BottoneOrdine ordine={ordine} onClick={handleOrdine} />
            <p className="text-gray-200 my-2">Completamento: {percentuale}%</p>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 list-none p-0">
                {
                    ordinate.length !== 0 && ordinate.map(
                        opera => (
                            <OperaCard onSegnaFinito={segnaComeFinito} opera={opera} key={opera.id} />
                        )
                    )
                }
            </ul></>
    )
}