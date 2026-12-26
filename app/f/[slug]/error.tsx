"use client"

import { useEffect } from "react"

type ErrorPageProps = {
    error: unknown,
    retry: () => void
}


export default function ErrorPage({ error, retry }: ErrorPageProps) {
    useEffect(() => {
        console.error("Errore: ", error)
    }, [error]);

    return (
        <section className="p-5 text-center">
            <h1>Ops! Qualcosa è andato storto</h1>
            <button onClick={retry}>Riprova</button>
        </section>
    );
}