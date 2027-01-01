"use client"

import { ChangeEvent, useActionState, useState } from "react"
import { salvaVoto } from "../lib/actions"

type FormVotoProps = { operaId: string }

export default function FormVoto({ operaId }: FormVotoProps) {
    const idCampo = `voto-${operaId}`
    const [voto, setVoto] = useState("") //Testo non numero
    const [stato, formAction, isPending] = useActionState(salvaVoto, { ok: false, message: '' })
    function handleOnChange(e: ChangeEvent<HTMLInputElement, HTMLInputElement>) {
        setVoto(e.target.value)
    }
    return (
        <form action={formAction}>
            <label htmlFor={idCampo}>Voto (1-10)</label>
            <input type="hidden" name="operaId" value={operaId} />
            <input
                name="voto"
                id={idCampo}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                type="number"
                value={voto}
                onChange={(e) => handleOnChange(e)}
            />
            <button type="submit" disabled={isPending}>Vota</button>
            {stato.message && <p className={stato.ok ? "text-green-600" : "text-red-600 text-sm"}>{stato.message}</p>}

        </form>
    );
}