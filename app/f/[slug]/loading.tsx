export default function Loading() {
    return (
        <div
            role="status"
            className="inline-flex items-center gap-2 text-white h-100"
        >
            <span
                aria-hidden="true"
                className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-red-900"
            />
            <span className="text-sm">Caricamento</span>
        </div>
    )
}