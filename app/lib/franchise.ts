import { opereLotr, opereStarWars, type Opera } from "./opere";

export type Franchise = {
    slug: string,
    nome: string,
    opere: Opera[]
}

export const franchise: Franchise[] = [
    {
        slug: 'lotr',
        nome: 'Il signore degli anelli',
        opere: opereLotr
    },
    {
        slug: 'sw',
        nome: 'STAR WARS',
        opere: opereStarWars
    }
]

export function getFranchiseBySlug(slug: string): Franchise | undefined {
    return franchise.find(f => f.slug === slug)
}