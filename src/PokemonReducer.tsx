import type { PokemonInfo } from "./PokemonInfo"

export type PokemonAction =
    | { type: "ADICIONAR"; pokemon: PokemonInfo }
    | { type: "REMOVER"; pokemon: PokemonInfo }
    | { type: "FAVORITAR"; pokemon: PokemonInfo }
    | { type: "DESFAVORITAR"; pokemon: PokemonInfo }
    | { type: "LIMPAR_FAVORITOS" }

export function pokemonReducer(state: PokemonInfo[], action: PokemonAction): PokemonInfo[] {
    switch (action.type) {
        case "ADICIONAR":
            if (state.some(p => p.url === action.pokemon.url)) return state;
            return [...state, action.pokemon]

        case "REMOVER":
            return state.filter((p) => p.url !== action.pokemon.url)

        case "FAVORITAR":
            return state.map(p => p.url === action.pokemon.url ? { ...p, favorito: true } : p)

        case "DESFAVORITAR":
            return state.map(p => p.url === action.pokemon.url ? { ...p, favorito: false } : p)

        case "LIMPAR_FAVORITOS":
            return state.map(p => ({ ...p, favorito: false }))

        default:
            return state;
    }
}
