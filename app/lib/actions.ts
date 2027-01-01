"use server"

import { franchise } from "./franchise"
import { refresh } from "next/cache"

export type StatoVoto = { ok: boolean, message: string }

export async function salvaVoto(previousState: StatoVoto, formData: FormData): Promise<StatoVoto> {
    const grezzo = formData.get("voto")
    if (typeof grezzo !== "string") {
        return { ok: false, message: "Non è una stringa" }
    }
    const voto = Number(grezzo)
    if (isNaN(voto) || voto < 1 || voto > 10) {
        return { ok: false, message: "Il voto è fuori intervallo" }
    }
    const operaId = formData.get("operaId")
    // flatMap trasforma ogni elemento in una lista e poi unisce le liste in una sola
    const opera = franchise.flatMap((f) => f.opere).find(o => o.id === operaId)
    if (!opera) {
        console.log("Operaid errato: ", operaId)
        return { ok: false, message: "Opera non trovata" }
    }

    opera.voto = voto
    refresh()
    console.log("Voto", voto, "per", opera.titolo)
    return { ok: true, message: 'Voto salvato' }
}