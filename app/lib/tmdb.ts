import "server-only"
import { cacheLife } from "next/cache"

type FilmTmdb = {
    title: string,
    release_date: string
}

export async function getFilm(id: number): Promise<FilmTmdb> {
    "use cache"
    cacheLife("weeks")
    console.log("getFilm eseguita", id, new Date().toLocaleTimeString())
    const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?language=it-IT`, {
        'headers': { Authorization: `Bearer ${process.env.TMDB_API_KEY}`, accept: 'application/json' }
    })
    if (!res.ok) {
        throw new Error("Tmdb fetch error")
    }
    return res.json()
}