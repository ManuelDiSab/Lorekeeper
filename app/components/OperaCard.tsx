import { Opera } from "../lib/opere"

type OperaCardProps = {
    opera: Opera
}

export default function OperaCard({ opera }: OperaCardProps) {
    function getVoteColor(voto: number): string {

        switch (true) {
            case voto <= 3:
                return 'text-red-600'
            case voto <= 5:
                return 'text-orange-500';
            case voto === 6:
                return 'text-400';
            case voto <= 8:
                return 'text-lime-500';
            default:
                return 'text-white';
        }
    }

    return <li className="border-fuchsia-700 border-2 p-4 rounded-md bg-blue-950">
        <h2 className={`${opera.stato === 'saltato' ? 'line-through' : ''} font-sans font-bold`}>{opera.titolo}</h2>
        {opera.stato && <p className="text-sm">Stato: {opera.stato}</p>}
        {opera.voto && <p>Voto: <span className={getVoteColor(opera.voto)}>{opera.voto}</span></p>}
        <h3 className="text-sm text-gray-400">Uscita: {opera.annoUscita}</h3>
    </li>
}