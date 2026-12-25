"use client"

type Ordine = 'cronologico' | 'uscita'

type BottoneProps = {
    ordine: Ordine,
    onClick: () => void
}

export default function BottoneOrdine({ ordine, onClick }: BottoneProps) {


    return (
        <button type="button" onClick={onClick}
            className='my-4 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 border-2 bg-gray-300 text-blue-950 cursor-pointer'>
            Ordine: {ordine}
        </button>
    )
}