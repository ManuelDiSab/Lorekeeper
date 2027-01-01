import { Opera } from "@/app/lib/opere"
import FormVoto from "./FormVoto";
type OperaCardProps = {
    opera: Opera,
    onSegnaFinito: (id: string) => void
}

// Fuori per evitare che venga ricreata ad ogni re-render
function getVoteColor(voto: number): string {
    switch (true) {
        case voto <= 3:
            return 'text-red-600'
        case voto <= 5:
            return 'text-orange-500';
        case voto === 6:
            return 'text-400-yellow';
        case voto <= 8:
            return 'text-lime-500';
        case voto <= 8.9:
            return 'text-green-500'
        case voto <= 10:
            return 'text-green-800'
        default:
            return 'text-white';
    }
}


export default function OperaCard({ opera, onSegnaFinito }: OperaCardProps) {

    return <li className="border-fuchsia-700 border-2 p-4 rounded-md bg-blue-950">
        <h2 className={`${opera.stato === 'saltato' ? 'line-through' : ''} font-sans font-bold`}>{opera.titolo}</h2>
        {opera.errorTmdb && <p className="text-red-700">Dati tmdb non disponibili</p>}
        {opera.stato && <p className="text-sm">Stato: {opera.stato}</p>}
        {opera.voto !== undefined && <p>Voto: <span className={getVoteColor(opera.voto)}>{opera.voto}</span></p>}
        <h3 className="text-sm text-gray-400">Uscita: {opera.annoUscita}</h3>
        <button disabled={opera.stato === 'finito'} type="button" onClick={() => onSegnaFinito(opera.id)}
            className="my-4 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 border-2 bg-green-600 text-white border-black 
            cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed">Completato</button>
        <FormVoto operaId={opera.id} />
    </li>
}