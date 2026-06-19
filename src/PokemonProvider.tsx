import { useEffect, useReducer, useRef, useState } from "react";
import type { ReactNode } from "react";
import { pokemonReducer } from "./PokemonReducer";
import { PokemonContext } from "./PokemonContext";
import type { PokemonResult } from "./PokemonResult";
import UseFetch from "./UseFetch";
import UseLocalStorage from "./UseLocalStorage";
import type { PokemonInfo } from "./PokemonInfo";

const INITIAL_URL = "https://pokeapi.co/api/v2/pokemon";

export function PokemonProvider({ children }: { readonly children: ReactNode }) {

    const [cachedPokemons, savePokemons] = UseLocalStorage<PokemonInfo[]>("pokemons", []);

    const [state, dispatch] = useReducer(pokemonReducer, cachedPokemons);
    const [url, setUrl] = useState(INITIAL_URL);
    const [loadingAll, setLoadingAll] = useState(false);

    const { data, loading } = UseFetch<PokemonResult>(url);

    useEffect(() => {
        if (data?.results) {
            const novos = data.results.map(p => ({ ...p, favorito: false }));
            novos.forEach(pokemon => dispatch({ type: "ADICIONAR", pokemon }));
        }
    }, [data]);

    // Persiste o state no localStorage sempre que ele mudar.
    // useRef evita rodar na hidratação inicial (quando state === cachedPokemons).
    const isFirstRender = useRef(true);
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        savePokemons(state);
    }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

    const loadMore = () => {
        if (data?.next) setUrl(data.next);
    };

    const remover = (pokemonName: string) => {
        const pokemon = state.find(p => p.name === pokemonName);
        if (!pokemon || pokemon.favorito) return;
        dispatch({ type: "REMOVER", pokemon });
    };

    const favoritar = (pokemonName: string) => {
        const pokemon = state.find(p => p.name === pokemonName);
        if (!pokemon) return;
        dispatch({ type: pokemon.favorito ? "DESFAVORITAR" : "FAVORITAR", pokemon });
    };

    const loadAll = async () => {
        if (!data?.next) return;
        setLoadingAll(true);
        let nextUrl: string | null = data.next;
        while (nextUrl) {
            const res = await fetch(nextUrl);
            const page: PokemonResult = await res.json();
            page.results.map(p => ({ ...p, favorito: false }))
                .forEach(pokemon => dispatch({ type: "ADICIONAR", pokemon }));
            nextUrl = page.next ?? null;
        }
        setLoadingAll(false);
    };

    return (
        <PokemonContext.Provider value={{ state, dispatch, loadMore, hasMore: !!data?.next, loadingMore: loading, loadAll, loadingAll, remover, favoritar }}>
            {children}
        </PokemonContext.Provider>
    )
}
