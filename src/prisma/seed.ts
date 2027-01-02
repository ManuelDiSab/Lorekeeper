import { db } from "@/src/prisma/db"
import { franchise } from "@/app/lib/franchise"


async function seed() {

    for (const f of franchise) {
        // per ogni franchise dell'array
        const creato = await db.orm.public.Franchise.create({
            slug: f.slug,
            nome: f.nome
        })
        for (const o of f.opere) {
            await db.orm.public.Opera.create({
                franchiseId: creato.id,
                titolo: o.titolo,
                stato: o.stato,
                voto: o.voto ?? null,
                annoUscita: o.annoUscita,
                tmdbId: o.tmdbId,
                tipo: o.tipo,
                ordineCronologico: o.ordineCronologico

            })

        }

    }
    await db.close()// chiude la connessione
}

seed()