"use client"

import { ChangeEvent, useState } from "react"

export default function FormVoto() {
    const [voto, setVoto] = useState("") //Testo non numero
    const numVoto = Number(voto)
    const votoValido = (numVoto >= 1 && numVoto <= 10)

    function handleOnChange(e: ChangeEvent<HTMLInputElement, HTMLInputElement>) {
        setVoto(e.target.value)
    }
    return (
        <form>
            <label htmlFor="voto">Voto (1-10)</label>
            <input
                id="voto"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                type="number"
                value={voto}
                onChange={(e) => handleOnChange(e)}
            />
            {/* mostra un messaggio d'errore solo se il campo NON è vuoto e NON è valido */}
            {!votoValido && voto !== '' && <p className="text-red-600 text-sm">Il voto non è valido. Inserisci un numero da 1 a 10</p>}
            <p>Anteprima: {voto}</p>
        </form>
    );
}