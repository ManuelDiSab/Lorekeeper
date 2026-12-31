
export type Opera = {
    id: string,
    tmdbId?: number,
    titolo: string,
    tipo: 'film' | 'serie' | 'libro' | 'gioco',
    annoUscita: number,
    stato?: 'da-fare' | 'in-corso' | 'finito' | 'saltato',
    voto?: number,
    ordineCronologico: number,
    errorTmdb?: boolean
}

export const opereLotr: Opera[] = [
    {
        id: '1',
        tmdbId: 120,
        titolo: "Il Signore degli Anelli - La Compagnia dell'Anello",
        tipo: 'film',
        annoUscita: 2001,
        stato: 'finito',
        voto: 8.5,
        ordineCronologico: 4
    },
    {
        id: '2',
        tmdbId: 121,
        titolo: "Il Signore degli Anelli - Le due torri",
        tipo: 'film',
        annoUscita: 2002,
        stato: 'finito',
        voto: 9,
        ordineCronologico: 5
    },
    {
        id: '3',
        tmdbId: 122,
        titolo: "Il Signore degli Anelli - Il ritorno del re",
        tipo: 'film',
        annoUscita: 2003,
        stato: 'finito',
        voto: 10,
        ordineCronologico: 6
    },
    {
        id: '4',
        titolo: "Il Signore degli Anelli - Gli anelli del potere",
        tipo: 'serie',
        annoUscita: 2022,
        stato: 'saltato',
        ordineCronologico: 1
    }
]


export const opereStarWars: Opera[] = [
    // Episodi I–IX (Saga degli Skywalker)
    { id: 'sw-ep-1', titolo: 'Star Wars: Episodio I – La minaccia fantasma', tipo: 'film', annoUscita: 1999, voto: 5, stato: 'finito', ordineCronologico: 1 },
    { id: 'sw-ep-2', titolo: 'Star Wars: Episodio II – L\'attacco dei cloni', tipo: 'film', annoUscita: 2002, voto: 5, stato: 'finito', ordineCronologico: 2 },
    { id: 'sw-ep-3', stato: 'finito', titolo: 'Star Wars: Episodio III – La vendetta dei Sith', tipo: 'film', annoUscita: 2005, voto: 8.5, ordineCronologico: 3 },
    { id: 'sw-ep-4', titolo: 'Star Wars: Episodio IV – Una nuova speranza', stato: 'finito', tipo: 'film', annoUscita: 1977, voto: 7.5, ordineCronologico: 7 },
    { id: 'sw-ep-5', titolo: 'Star Wars: Episodio V – L\'Impero colpisce ancora', stato: 'finito', tipo: 'film', annoUscita: 1980, voto: 8, ordineCronologico: 8 },
    { id: 'sw-ep-6', titolo: 'Star Wars: Episodio VI – Il ritorno dello Jedi', stato: 'finito', tipo: 'film', annoUscita: 1983, voto: 8, ordineCronologico: 9 },
    { id: 'sw-ep-7', titolo: 'Star Wars: Episodio VII – Il risveglio della Forza', stato: 'finito', tipo: 'film', annoUscita: 2015, voto: 4.5, ordineCronologico: 10 },
    { id: 'sw-ep-8', titolo: 'Star Wars: Episodio VIII – Gli ultimi Jedi', tipo: 'film', stato: 'finito', annoUscita: 2017, voto: 4, ordineCronologico: 11 },
    { id: 'sw-ep-9', titolo: 'Star Wars: Episodio IX – L\'ascesa di Skywalker', tipo: 'film', stato: 'finito', annoUscita: 2019, voto: 1, ordineCronologico: 12 },

    // Film standalone / spin-off cinematografici
    { id: 'sw-cw-movie', titolo: 'Star Wars: The Clone Wars', tipo: 'film', annoUscita: 2008, ordineCronologico: 4 },
    { id: 'sw-rogue-one', titolo: 'Rogue One: A Star Wars Story', tipo: 'film', stato: 'finito', annoUscita: 2016, ordineCronologico: 5 },
    { id: 'sw-solo', titolo: 'Solo: A Star Wars Story', tipo: 'film', stato: 'finito', annoUscita: 2018, ordineCronologico: 6 },
];